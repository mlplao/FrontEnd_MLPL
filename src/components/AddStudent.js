import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddStudent() {
    const [form, setForm] = useState({
        student_id: "",
        full_name: "",
        course: "",
        year_level: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://127.0.0.1:8000/api/students/", form);
            alert("Student added successfully!");
            navigate("/students");
        } catch (error) {
            console.error(error);
            alert("Failed to add student.");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h2>Add New Student</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="student_id"
                    placeholder="Student ID"
                    value={form.student_id}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={form.course}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="number"
                    name="year_level"
                    placeholder="Year Level"
                    value={form.year_level}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}

export default AddStudent;
