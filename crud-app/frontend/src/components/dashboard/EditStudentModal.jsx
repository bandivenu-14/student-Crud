import { useEffect, useState } from "react";

function EditStudentModal({ student, onUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(student.id, formData);
  };

  return (
    <div
      className="modal fade"
      id="editModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Edit Student</h5>

            <button
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="modal-body">

              <input
                className="form-control mb-3"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
              />

              <input
                className="form-control mb-3"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                placeholder="Age"
              />

              <input
                className="form-control"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Course"
              />

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                type="button"
              >
                Close
              </button>

              <button
                className="btn btn-primary"
                type="submit"
                data-bs-dismiss="modal"
              >
                Save Changes
              </button>

            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default EditStudentModal;