const express = require('express');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// In-memory data store
let students = [];
let nextId = 1;

// Routes
app.get('/api/students', (req, res) => {
    res.json(students);
});

app.get('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
});

app.post('/api/students', (req, res) => {
    const { name, email, age } = req.body;
    if (!name || !email || age === undefined) {
        return res.status(400).json({ error: 'Name, email, and age are required' });
    }
    const newStudent = { id: nextId++, name, email, age };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, age } = req.body;
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex !== -1) {
        students[studentIndex] = { id, name, email, age };
        res.json(students[studentIndex]);
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
});

app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex !== -1) {
        students.splice(studentIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});