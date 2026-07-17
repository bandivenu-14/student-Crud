import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsCards from "../components/dashboard/StatsCards";
import SearchBar from "../components/dashboard/SearchBar";
import StudentTable from "../components/dashboard/StudentTable";
import EditStudentModal from "../components/dashboard/EditStudentModal";
import StudentForm from "../components/dashboard/StudentForm";

import {
  getStudents,
  deleteStudent,
  updateStudent,
} from "../services/studentService";

function Home() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await deleteStudent(id);
      loadStudents();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (id, student) => {
    try {
      await updateStudent(id, student);
      loadStudents();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <DashboardHeader
          onAddStudent={() => setShowForm(!showForm)}
        />

        {showForm && (
          <div className="mb-4">
            <StudentForm
              onSuccess={() => {
                loadStudents();
                setShowForm(false);
              }}
            />
          </div>
        )}

        <StatsCards students={students} />

        <div className="mt-4">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />
        </div>

        <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
          <h4 className="fw-bold mb-0">Students</h4>

          <span className="badge bg-primary fs-6">
            {filteredStudents.length} Records
          </span>
        </div>

        <StudentTable
          students={filteredStudents}
          setSelectedStudent={setSelectedStudent}
          onDelete={handleDelete}
        />

        <EditStudentModal
          student={selectedStudent}
          onUpdate={handleUpdate}
        />
      </div>
    </>
  );
}

export default Home;