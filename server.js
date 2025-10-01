const app = require('./app');
const mongoose = require('mongoose');
require('dotenv').config();


const PORT = process.env.PORT || 3003
const MONGODB = process.env.MONGODB_URL
mongoose.connect(MONGODB)
.then(() => {
  console.log('Connected');

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is Listening on http://localhost:${PORT}`);
  });
})
.catch((err)=>{
    console.log("Error to Connect MongoDB ",{err:err.message})
})
