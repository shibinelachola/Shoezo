const mongoose = require('mongoose');

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('DB CONNECTED');
  })
  .catch(error => {
    console.log(error);
  });

module.exports = mongoose;    
