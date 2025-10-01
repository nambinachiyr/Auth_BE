const jwt = require('jsonwebtoken')
require("dotenv").config()

// first set in Postmen API -> Bearer Token
const isAuthenticated = async(req,res,next)=>{
   try{
    // Get the token
     const token = req.headers.authorization && req.headers.authorization.split(' ')[1]
     console.log(token)

     if(!token){
        res.status(404).json({message:"No token Provided"})
     }

    //  verify the token
     const tokenVerification = jwt.verify(token,process.env.JWT)
     console.log(tokenVerification)
     req.userId = tokenVerification.userId

    // MiddleWare -> Move to the next route
     next()
   }
   catch(err){
    res.status(500).json({message:"Server Error",err:err.message})
   }
}
module.exports = isAuthenticated
