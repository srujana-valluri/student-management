import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;
const DB_FILE = "./db.json";

/* =====================
   MIDDLEWARE
===================== */
app.use(express.json());

/* =====================
   HELPER FUNCTIONS
===================== */
function readDB() {
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* =====================
   HOME ROUTE
===================== */
app.get("/", (req, res) => {
  res.send("Student Management System API is running 🚀");
});

/* =====================
   GET ALL STUDENTS
===================== */
app.get("/students", (req, res) => {
  const data = readDB();
  res.status(200).json(data.students);
});

/* =====================
   ADD NEW STUDENT
===================== */
app.post("/students", (req, res) => {
  const { name, course, year } = req.body;

  if (!name || !course || !year) {
    return res.status(400).json({
      message: "All fields (name, course, year) are required"
    });
  }

  const data = readDB();

  const newStudent = {
    id: Date.now(),
    name,
    course,
    year
  };

  data.students.push(newStudent);
  writeDB(data);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});

/* =====================
   UPDATE STUDENT
===================== */
app.put("/students", (req, res) => {
  const { id, name, course, year } = req.body;
  const data = readDB();

  const student = data.students.find(s => s.id == id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  if (name) student.name = name;
  if (course) student.course = course;
  if (year) student.year = year;

  writeDB(data);

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
});

/* =====================
   DELETE STUDENT
===================== */
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const data = readDB();

  const index = data.students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const deletedStudent = data.students.splice(index, 1);
  writeDB(data);

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent[0]
  });
});

/* =====================
   SERVER START
===================== */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
