const { Queue } = require('bullmq');
const redis = require('./config/redis');

const taskQueue = new Queue('taskQueue', { 
  connection: redis,
  defaultJobOptions: {
    removeOnComplete: 1,
    removeOnFail: 3
  }
});

const addTaskJob = async (taskId) => {
  await taskQueue.add('processTask', { taskId }, {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000
    }
  });
  console.log(`📤 Job added: ${taskId}`);
};

module.exports = { taskQueue, addTaskJob };
