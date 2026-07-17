import { FaGraduationCap, FaGithub } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg bg-white shadow-sm sticky-top"
      style={{ borderBottom: "1px solid #e5e7eb" }}
    >
      <div className="container">
        <a
          className="navbar-brand fw-bold fs-4 text-primary d-flex align-items-center"
          href="/"
        >
          <FaGraduationCap className="me-2" />
          Student Dashboard
        </a>

        <div className="ms-auto">
          <button className="btn btn-light rounded-circle">
            <FaGithub />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;