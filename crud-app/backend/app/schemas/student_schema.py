from pydantic import BaseModel, Field, ConfigDict


class Student(BaseModel):
    """
    Schema for creating a new student.
    """

    name: str = Field(
        ...,
        min_length=2,
        max_length=50,
        description="Student's full name",
        examples=["Venu Madhav"],
    )

    age: int = Field(
        ...,
        gt=0,
        lt=100,
        description="Student's age",
        examples=[21],
    )

    course: str = Field(
        ...,
        min_length=2,
        max_length=50,
        description="Course enrolled by the student",
        examples=["Computer Science"],
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "Venu Madhav",
                "age": 21,
                "course": "Computer Science"
            }
        }
    )