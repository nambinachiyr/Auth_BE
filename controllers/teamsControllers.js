
const students_Model = require('../models/students_Model')

const teamsController = {
    getAllStudents:async(req,res)=>{
        const allStudents = await students_Model.find()
        res.json({message:"Get it",allStudents})
    },
    getStudentByID:async(req,res)=>{
       try{
        // Get the id from the req
         const id = req.params.id;

        //  Find the Student by id
        const isHere = await students_Model.findById(id)

        if(!isHere){
            res.status(404).json({message:"This is Student is not Exist"})
        }
        res.status(200).json(isHere)

       }catch(err){
        res.status(500).json({message:"Server Error",err:err.message})
       }
    },
    createStudent:async(req,res)=>{
        try{
            const newStudent = req.body
            // console.log(newStudent);
            const add = new students_Model(newStudent)
            const savedStudent = await add.save()
            res.status(201).json({message:"Created Successfull!!:)"}) 
        }
        catch(err){
           res.status(500).json({message:"Creating Student's detailed is Failed!",err:err.message})
        }
    },
    updatedRecords:async(req,res)=>{
        try{
          // Retrive id from the request api
          const id = req.params.id

          const newUpdated = req.body
         //Check the Id whethere is DB have or not
         const isExist = await students_Model.findById(id)
         
         //if true Get that id of the student records
         if(!isExist){
            res.status(404).json({message:"The Student is not exist:("})
        }
        const getDataAndUpDated = await students_Model.findByIdAndUpdate(id,newUpdated,{new:true})          
        res.status(202).json({message:"Updated Successfully:)",getDataAndUpDated})              
        }
        catch(err){
          res.status(500).json({message:"Server Error",err:err.message})
        }
    },
    deleteStudent:async(req,res)=>{
        try{
          const id = req.params.id
          const ishere = await students_Model.findById(id)
          if(!ishere){
            res.status(404).json({message:"This student is not Exist"})
          }
          const deleted = await students_Model.findByIdAndDelete(id)
          res.status(200).json({message:"Successfully Deleted:)",deleted})
        }catch(err){
            res.status(500).json({message:err.message})
        }
    }

};
module.exports = teamsController