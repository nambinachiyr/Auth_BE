const mongoose = require('mongoose');

const Teams_Schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    tasks:{
      no_of_task_completed:Number,
      current_task:{
                type:String,
                enum:["Pending","InProgress","Completed"],
                default:"Pending"
            }
    },
    project_level:String,
},
{timestamps:true}
)

module.exports = mongoose.model('Students',Teams_Schema,'t-9-teams')