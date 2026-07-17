import api from "../api/axios";

// Get all students
export const getStudents = async () => {
  const response = await api.get("/api/students/");
  return response.data;
};

// Add a student
export const addStudent = async (student) => {
  const response = await api.post("/api/students/", student);
  return response.data;
};

// Update a student
export const updateStudent = async (id, student) => {
  const response = await api.put(`/api/students/${id}`, student);
  return response.data;
};

// Delete a student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/api/students/${id}`);
  return response.data;
};