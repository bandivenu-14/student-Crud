import { FaEdit, FaTrash } from "react-icons/fa";

function StudentTable({
  students,
  setSelectedStudent,
  onDelete,
}) {
  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-header bg-white border-0 py-3">
        <h5 className="fw-bold mb-0">Students List</h5>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted py-5">
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-warning btn-sm me-2"
                      data-bs-toggle="modal"
                      data-bs-target="#editModal"
                      onClick={() => setSelectedStudent(student)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(student.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;