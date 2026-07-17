from motor.motor_asyncio import AsyncIOMotorClient

from app.core.config import MONGODB_URL, DATABASE_NAME
client = AsyncIOMotorClient(MONGODB_URL)

database = client[DATABASE_NAME]

student_collection = database["students"]

def get_database():
    """
    Returns the MongoDB database instance.
    """
    return database