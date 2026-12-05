const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Get all students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// Add student
app.post("/students", (req, res) => {
    const { name, email, phone, course } = req.body;

    const sql = `
        INSERT INTO students (name, email, phone, course)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, course], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Student added successfully" });
    });
});

// Update student
app.put("/students/:id", (req, res) => {
    const { name, email, phone, course } = req.body;

    const sql = `
        UPDATE students
        SET name=?, email=?, phone=?, course=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, email, phone, course, req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: "Student updated successfully" });
        }
    );
});

// Delete student
app.delete("/students/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: "Student deleted successfully" });
        }
    );
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});