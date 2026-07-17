from fastapi import APIRouter, HTTPException, status

from app.schemas.student_schema import Student
from app.services.student_service import (
    create_student,
    get_all_students,
    get_student,
    update_student,
    delete_student,
)

router = APIRouter(
    prefix="/students",
    tags=["Students"],
)


@router.post(
    "/",
    status_code=status.HTTP_201_CREATED,
    summary="Create a new student",
)
async def add_student(student: Student):
    return await create_student(student.model_dump())


@router.get(
    "/",
    summary="Get all students",
)
async def read_students():
    return await get_all_students()


@router.get(
    "/{student_id}",
    summary="Get a student by ID",
)
async def read_student(student_id: str):
    student = await get_student(student_id)

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found",
        )

    return student


@router.put(
    "/{student_id}",
    summary="Update student details",
)
async def edit_student(student_id: str, student: Student):
    updated_student = await update_student(
        student_id,
        student.model_dump(),
    )

    if updated_student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found",
        )

    return updated_student

@router.delete(
    "/{student_id}",
    summary="Delete a student",
)
async def remove_student(student_id: str):
    deleted = await delete_student(student_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found",
        )

    return {
        "message": "Student deleted successfully"
    }