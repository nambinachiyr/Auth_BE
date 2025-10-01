const register_Model = require('../models/register_Model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
require('dotenv').config()

const authController = {
  register: async (req, res) => {
    try {
      // Receive the data from the body using api
      const { name, email, password } = req.body;

      //Check the user is already exist or not
      const isExist = await register_Model.findOne({ email });
      //console.log(isExist)
      // If the user is already exist
      if (isExist) {
        res.status(400).json({ message: 'User is already exist!!' });
      }
      // If Not go to next move

      //change the PW to hased PW for security reason
      const hashedPW = await bcrypt.hash(password, 10);

      // Create the new user Object
      const newUser = new register_Model({
        name,
        email,
        password: hashedPW,
      });

      // save the object into DB
      const SavedUser = await newUser.save();

      res.status(200).json({ message: 'Successfully Created!!:)', SavedUser });
    } catch (err) {
      res.status(500).json({ message: 'Server Error ', err: err.message });
    }
  },

  loginUser: async (req, res) => {
    try {
      const { email, password } = req.body;
      const isExist = await register_Model.findOne({ email });
      console.log(isExist);
      if (!isExist) {
        res.status(404).json({ message: 'This Student is not logged in' });
      }
      const hastPW = await bcrypt.compare(password, isExist.password);
      // console.log(hastPW);
      if (!hastPW) {
        res.status(404).json({ message: 'Incorrect Password' });
      }
      // Create JWT token and 
      const jwtoken = jwt.sign({"userId":isExist._id},process.env.JWT,{expiresIn:"2h"})
      res.status(200).json({ message: 'Successfully Logged In' ,jwtoken});
    } catch (err) {
      res.status(500).json({ message: 'Server Error', err: err.message });
    }
  },
};

module.exports = authController;
