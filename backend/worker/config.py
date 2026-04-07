import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/taskflow')
    REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379')
    
config = Config()

