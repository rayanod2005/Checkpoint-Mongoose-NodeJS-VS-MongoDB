var express = require('express');
var router = express.Router();
const Student = require('../models/student');
const mongoose = require('mongoose');
/* GET students all listing. */
router.get('/:id', async function (req, res, next) {
    try {
        const students = await Student.find({});    
        res.json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;