import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/api/students/")
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.error("Error fetching students:", error);
            });
    }, []);

    return (
        <div className="student-list-container">
            <h1>Student List</h1>
            {students.length > 0 ? (
                <ul>
                    {students.map((student) => (
                        <li key={student.id}>
                            <strong>{student.full_name}</strong> —{" "}
                            {student.course} ({student.year_level})
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No students found.</p>
            )}
        </div>
    );
}

export default StudentList;
