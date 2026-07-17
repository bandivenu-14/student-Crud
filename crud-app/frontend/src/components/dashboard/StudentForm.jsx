import { useState } from "react";
import { addStudent } from "../../services/studentService";;

function StudentForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await addStudent({
      ...formData,
      age: Number(formData.age),
    });

    setFormData({
      name: "",
      age: "",
      course: "",
    });

    if (onSuccess) onSuccess();

    alert("Student added successfully!");
  } catch (error) {
    console.error("Add Student Error:", error);
    console.log(error.response?.data);

    alert("Failed to add student.");
  }
};

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="mb-4">Add Student</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              name="age"
              className="form-control"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Course</label>
            <input
              type="text"
              name="course"
              className="form-control"
              value={formData.course}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;