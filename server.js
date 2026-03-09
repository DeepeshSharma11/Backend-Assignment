const express = require("express");
const app = express();

app.use(express.json());

// Middleware to print request URL
app.use((req, res, next) => {
    console.log("Request URL:", req.url);
    next();
});

// Array to store students
let students = [
    { id: 1, name: "Rahul", age: 20 },
    { id: 2, name: "Ankit", age: 21 }
];

// GET /students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST /students
app.post("/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    students.push(student);
    res.json(student);
});

// PUT /students/:id
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) return res.status(404).json({ message: "Student not found" });

    student.name = req.body.name;
    student.age = req.body.age;

    res.json(student);
});

// DELETE /students/:id
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);

    res.json({ message: "Student deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});