const mongoose = require('mongoose')

const register_Schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["student","admin"],
        default:"student"
    },

},
{timestamps:true}
)
module.exports = mongoose.model("resiter_Model",register_Schema,'Users')