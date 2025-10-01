const express = require('express');
const {getAllStudents, createStudent, updatedRecords, getStudentByID, deleteStudent} = require('../controllers/teamsControllers');
const isAuthenticated = require('../auth/isAuthenticated');

const teamsRouters = express.Router();

teamsRouters.get('/',isAuthenticated,getAllStudents)
teamsRouters.get('/:id',getStudentByID)
teamsRouters.post('/',isAuthenticated,createStudent)
teamsRouters.put('/:id',isAuthenticated,updatedRecords)
teamsRouters.delete('/:id',isAuthenticated,deleteStudent)


module.exports = teamsRouters;