import { FaPlusCircle } from "react-icons/fa";

function DashboardHeader({ onAddStudent }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-5">
      <div>
        <h2 className="fw-bold mb-1">Dashboard</h2>
        <p className="text-muted mb-0">
          Manage your students efficiently.
        </p>
      </div>

      <button
        className="btn btn-primary px-4 py-2 rounded-pill"
        onClick={onAddStudent}
      >
        <FaPlusCircle className="me-2" />
        Add Student
      </button>
    </div>
  );
}

export default DashboardHeader;