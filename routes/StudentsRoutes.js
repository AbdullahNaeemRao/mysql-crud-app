const express = require('express')
const { getStudents, getStudentByID, createStudent, updateStudent, deleteStudent } = require('../config/controller/StudentController')

// router objects

const router = express.Router()

//routes

// Get all studets list || get
router.get('/getall', getStudents)

// Get Student By ID
router.get('/get/:id', getStudentByID)

//create student || post
router.post('/create', createStudent)

//update student || Put
router.put('/update/:id',updateStudent)

// DELETE Student || Delete
router.delete('/delete/:id', deleteStudent)

module.exports = router