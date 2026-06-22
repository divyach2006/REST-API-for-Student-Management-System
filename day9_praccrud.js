const express = require("express");

const app = express();
app.use(express.json());

let students = [];
let idCounter = 1;

// 1. Create Student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    const newStudent = {
        id: idCounter++,
        name,
        age,
        course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 2. Read All Students
app.get("/students", (req, res) => {
    res.json(students);
});

// 4. Update Student
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;

    res.json(student);
});

// 5. Delete Student
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
}); 