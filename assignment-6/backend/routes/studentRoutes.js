const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// ADD STUDENT (GET for easy browser use)
router.get('/addtest', async (req, res) => {
  const student = new Student({
    name: "Arnav Sharma",
    email: "arnav@gmail.com",
    course: "IT"
  });
  await student.save();
  res.send("Student Added");
});

// VIEW STUDENTS
router.get('/view', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// DELETE STUDENT
router.get('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Student Deleted");
});

module.exports = router;