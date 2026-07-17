from bson import ObjectId
from bson.errors import InvalidId

from app.core.database import student_collection
from app.models.student_model import student_helper


async def create_student(student_data: dict):
    result = await student_collection.insert_one(student_data)

    student = await student_collection.find_one(
        {"_id": result.inserted_id}
    )

    return student_helper(student)


async def get_all_students():
    students = []

    async for student in student_collection.find():
        students.append(student_helper(student))

    return students

async def get_student(student_id: str):
    try:
        student = await student_collection.find_one(
            {"_id": ObjectId(student_id)}
        )

        if student:
            return student_helper(student)

        return None

    except InvalidId:
        return None

async def update_student(student_id: str, student_data: dict):
    try:
        result = await student_collection.update_one(
            {"_id": ObjectId(student_id)},
            {"$set": student_data}
        )

        if result.modified_count == 0:
            return None

        updated_student = await student_collection.find_one(
            {"_id": ObjectId(student_id)}
        )

        return student_helper(updated_student)

    except InvalidId:
        return None


async def delete_student(student_id: str):
    try:
        result = await student_collection.delete_one(
            {"_id": ObjectId(student_id)}
        )

        return result.deleted_count > 0

    except InvalidId:
        return False