import asyncio
import redis.asyncio as redis
from pymongo import MongoClient
from config import config
import json
from datetime import datetime
from processors import process_task
import logging
import signal
import sys

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class TaskWorker:
    def __init__(self):
        self.redis = redis.from_url(config.REDIS_URL)
        self.mongo_client = MongoClient(config.MONGO_URI)
        self.db = self.mongo_client.taskflow
        self.waiting_queue = 'bull:taskQueue:0'
    
    async def start(self):
        """Start consuming jobs from Redis queue"""
        logger.info('🐍 Python Worker starting...')
        
        # Create consumer
        consumer = self.redis
        await consumer.connect()
        
        while True:
            try:
                # BLPOP from BullMQ waiting queue
                job_raw = await consumer.blpop(self.waiting_queue, timeout=5)
                
                if job_raw:
                    _, job_data = job_raw
                    job = json.loads(job_data.decode('utf-8'))
                    task_id = job['data']['taskId']
                    logger.info(f'🔄 Processing task: {task_id}')
                    await self.process_job(task_id)
                    
            except Exception as e:
                logger.error(f'❌ Worker error: {e}')
                await asyncio.sleep(1)
    
    async def process_job(self, task_id):
        """Process single job"""
        try:
            # Fetch task from MongoDB
            task = self.db.tasks.find_one({'_id': task_id})
            if not task:
                logger.warning(f'Task {task_id} not found')
                return
            
            # Update status to running
            self.db.tasks.update_one(
                {'_id': task_id},
                {'$set': {'status': 'running'}}
            )
            
            # Process task
            result = await process_task(task)
            
            # Update with result
            self.db.tasks.update_one(
                {'_id': task_id},
                {
                    '$set': {
                        'status': 'success',
                        'result': result,
                        'completedAt': datetime.utcnow()
                    }
                }
            )
            logger.info(f'✅ Task {task_id} completed: {result}')
            
        except Exception as e:
            logger.error(f'❌ Task {task_id} failed: {e}')
            self.db.tasks.update_one(
                {'_id': task_id},
                {
                    '$set': {
                        'status': 'failed',
                        'error': str(e)
                    }
                }
            )
        finally:
            pass
            # Move from processing back to queue or remove
            # Job already popped from BullMQ queue, no need to remove
    
    async def shutdown(self):
        logger.info('🛑 Worker shutting down...')
        self.redis.close()
        self.mongo_client.close()

async def main():
    worker = TaskWorker()
    
    # Graceful shutdown
    def signal_handler(sig, frame):
        asyncio.create_task(worker.shutdown())
        sys.exit(0)
    
    signal.signal(signal.SIGINT, signal_handler)
    signal.signal(signal.SIGTERM, signal_handler)
    
    try:
        await worker.start()
    except KeyboardInterrupt:
        await worker.shutdown()

if __name__ == '__main__':
    asyncio.run(main())

