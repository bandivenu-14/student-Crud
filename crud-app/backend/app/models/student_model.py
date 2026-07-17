from typing import Any, Dict


def student_helper(student: Dict[str, Any]) -> Dict[str, Any]:
    """
    Convert MongoDB document into a JSON-serializable dictionary.
    """

    return {
        "id": str(student.get("_id")),
        "name": student.get("name"),
        "age": student.get("age"),
        "course": student.get("course"),
    }