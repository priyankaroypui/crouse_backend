
const express = require('express');
const { createCourse, getCourses, updateCourse, deleteCourse } = require('../controllers/courseController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, createCourse);
router.get('/', auth, getCourses);
router.put('/:id', auth, updateCourse);
router.delete('/:id', auth, deleteCourse);

module.exports = router;
