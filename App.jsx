import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/students";

function App() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);

    const fetchStudents = async () => {
        const res = await axios.get(API);
        setStudents(res.data);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editId) {
            await axios.put(`${API}/${editId}`, form);
            alert("Student updated successfully");
        } else {
            await axios.post(API, form);
            alert("Student added successfully");
        }

        setForm({
            name: "",
            email: "",
            phone: "",
            course: ""
        });

        setEditId(null);
        fetchStudents();
    };

    const handleEdit = (student) => {
        setForm(student);
        setEditId(student.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            await axios.delete(`${API}/${id}`);
            fetchStudents();
        }
    };

    return (
        <div className="container">
            <h1>Student Management System</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                />

                <input
                    name="course"
                    placeholder="Course"
                    value={form.course}
                    onChange={handleChange}
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>
            </form>

            <h2>Student Details</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.phone}</td>
                            <td>{student.course}</td>

                            <td>
                                <button onClick={() => handleEdit(student)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(student.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;