var express = require('express');
var router = express.Router();
const Student = require('../models/student');
const mongoose = require('mongoose');


/* GET students listing. */
router.get('/', async function (req, res, next) {
    studentSchema = [{ name: "rayan od", age: 20, major: "CS", gpa: 3.5 },
{ name: "ahmed ali", age: 22, major: "IT", gpa: 3.7 },
{ name: "sara mo", age: 21, major: "SE", gpa: 3.9 },
{ name: "lina ma", age: 23, major: "CS", gpa: 3.6 },
{ name: "omar sa", age: 24, major: "IT", gpa: 3.8 },
{ name: "nora ha", age: 20, major: "SE", gpa: 3.4 },
{ name: "khaled fa", age: 22, major: "CS", gpa: 3.2 },
{ name: "dina za", age: 21, major: "IT", gpa: 3.3 },
{ name: "yousef ab", age: 23, major: "SE", gpa: 3.7 },
{ name: "maya el", age: 24, major: "CS", gpa: 3.9 },
{name: "ali mo", age: 25, major: "IT", gpa: 3.1 },]
const ruslt =await Student.insertMany(studentSchema);
console.log("Data inserted");

    res.json(studentSchema);
});

module.exports = router;