
import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentDetails from "../components/StudentDetails";
import { getStudents, addStudents } from "../services/StudentApi";
import socket from "../services/socket";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch students from MongoDB
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();

    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Connection error:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  // Add student to MongoDB
  const addOn = async (student) => {
    try {
      const response = await addStudents(student);

      setStudents((previous) => [
        response.student,
        ...previous,
      ]);

      alert("Student added successfully!");
    } catch (error) {
      console.error("Add student error:", error);
      alert(error.response?.data?.message || "Failed to add student");
      throw error;
    }
  };

  return (
    <div className="flex-1 bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-2">Student Dashboard</h1>

      <p className="mb-6">Welcome to Student Management System!</p>

      <StudentForm addOn={addOn} />

      <h2 className="text-xl font-bold mt-8 mb-4">
        Student List ({students.length})
      </h2>

      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map((student) => (
            <StudentDetails
              key={student._id}
              {...student}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
