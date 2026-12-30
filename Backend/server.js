const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors({ origin: "http://localhost:5500" }));
app.use(express.json());

const students = [
  { id: 1, name: "Rahul", course: "MERN", status: "Active" },
  { id: 2, name: "Priya", course: "Java", status: "Active" },
  { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
  { id: 4, name: "Sneha", course: "Python", status: "Active" }
];

app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/api/students/active", (req, res) => {
  const active = students.filter((s) => s.status === "Active");
  res.status(200).json(active);
});

app.get("/api/students/inactive", (req, res) => {
  const inactive = students.filter((s) => s.status === "Inactive");
  res.status(200).json(inactive);
});

app.get("/api/students/count", (req, res) => {
  res.status(200).json({ count: students.length });
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});