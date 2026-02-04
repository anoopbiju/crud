const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const DATA_FILE = path.join(__dirname, "students.json");

app.use(express.json());

/* Utility functions */
const readStudents = () => {
  const data = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(data);
};

const writeStudents = (students) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
};



/* CREATE a student */
app.post("/students", (req, res) => {
  const students = readStudents();
  const newStudent = {
    id: Date.now().toString(),
    name: req.body.name,
    age: req.body.age,
    course: req.body.course,
  };

  students.push(newStudent);
  writeStudents(students);

  res.status(201).json(newStudent);
});

/* READ all students */
app.get("/students", (req, res) => {
  const students = readStudents();
  res.json(students);
});

/* READ a single student */
app.get("/students/:id", (req, res) => {
  const students = readStudents();
  const student = students.find(s => s.id === req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

/* UPDATE a student */
app.put("/students/:id", (req, res) => {
  const students = readStudents();
  const index = students.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const DATA_FILE = path.join(__dirname, "students.json");

app.use(express.json());

/* Utility functions */
const readStudents = () => {
  const data = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(data);
};

const writeStudents = (students) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
};



/* CREATE a student */
app.post("/students", (req, res) => {
  const students = readStudents();
  const newStudent = {
    id: Date.now().toString(),
    name: req.body.name,
    age: req.body.age,
    course: req.body.course,
  };

  students.push(newStudent);
  writeStudents(students);

  res.status(201).json(newStudent);
});

/* READ all students */
app.get("/students", (req, res) => {
  const students = readStudents();
  res.json(students);
});

/* READ a single student */
app.get("/students/:id", (req, res) => {
  const students = readStudents();
  const student = students.find(s => s.id === req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

/* UPDATE a student */
app.put("/students/:id", (req, res) => {
  const students = readStudents();
  const index = students.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students[index] = {
    ...students[index],
    name: req.body.name,
    age: req.body.age,
    course: req.body.course,
  };

  writeStudents(students);
  res.json(students[index]);
});

/* DELETE a student */
app.delete("/students/:id", (req, res) => {
  const students = readStudents();
  const filteredStudents = students.filter(s => s.id !== req.params.id);

  if (students.length === filteredStudents.length) {
    return res.status(404).json({ message: "Student not found" });
  }

  writeStudents(filteredStudents);
  res.json({ message: "Student deleted successfully" });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

  students[index] = {
    ...students[index],
    name: req.body.name,
    age: req.body.age,
    course: req.body.course,
  };

  writeStudents(students);
  res.json(students[index]);
});

/* DELETE a student */
app.delete("/students/:id", (req, res) => {
  const students = readStudents();
  const filteredStudents = students.filter(s => s.id !== req.params.id);

  if (students.length === filteredStudents.length) {
    return res.status(404).json({ message: "Student not found" });
  }

  writeStudents(filteredStudents);
  res.json({ message: "Student deleted successfully" });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
    



// import express from "express";
// const app=express();
// let users=[];
// app.use(express.json());
// app.get('/users',(req,res)=>{
//     res.json(users);
// });
// app.post('/users',(req,res)=>{
// const newUser={id:users.length+1,name:req.body.name};
// users.push(newUser);
// res.status(201).json(newUser);
// });

// app.put('/users')