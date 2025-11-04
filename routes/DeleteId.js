var express = require('express');
var router = express.Router();
const Student = require('../models/student');
const mongoose = require('mongoose');

// DELETE student by ID
router.delete('/:id', async function (req, res) {
    try {
        const { id } = req.params;
        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully', student: deletedStudent });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
