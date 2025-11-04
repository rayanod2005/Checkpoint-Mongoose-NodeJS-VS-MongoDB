var express = require('express');
var router = express.Router();
const Student = require('../models/student');


router.put('/:id', async function (req, res) {
    try {
        const { id } = req.params;
        const updatedData = {
            gpa: 5
        };

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            updatedData,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(updatedStudent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;





