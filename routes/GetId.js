var express = require('express');
var router = express.Router();
const Student = require('../models/student');
const mongoose = require('mongoose');
/* GET students ID listing. */
router.get('/:id', async function (req, res, next) {
    const studentId = req.params.id;
    try {
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        console.error('Error fetching student by ID:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;