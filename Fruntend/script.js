[9:57 am, 30/12/2026] Devesh Jain Pu: const API_BASE = "http://localhost:3000/api/students";

const loadAllBtn = document.getElementById("loadAllBtn");
const activeBtn = document.getElementById("activeBtn");
const inactiveBtn = document.getElementById("inactiveBtn");
const totalCountEl = document.getElementById("totalCount");
const statusMessageEl = document.getElementById("statusMessage");
const studentsBodyEl = document.getElementById("studentsBody");

function setStatus(message, isError = false) {
  statusMessageEl.textContent = message;
  statusMessageEl.classList.toggle("error", isError);
}

function renderStudents(students) {
  if (!Array.isArray(students) || students.length === 0) {
    studentsBodyEl.innerHTML = <tr><td colspan="4" class="empty">No matching students found.</td></tr>;
   …
[9:58 am, 30/12/2026] Devesh Jain Pu: const express = require("express");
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
  const inactive = students.…
[9:59 am, 30/12/2026] Devesh Jain Pu: 