import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

MONGODB_URL = os.getenv(
    "MONGODB_URL",
    "mongodb://localhost:27017"
)

DATABASE_NAME = os.getenv(
    "DATABASE_NAME",
    "student_db"
)


APP_NAME = "Student Management API"
APP_VERSION = "1.0.0"

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:5174",
]