// Using Node.js `require()`
const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://ncas_umar:UmAr$90613058@cluster0.i8hjpqh.mongodb.net/kmctict?appName=Cluster0")
  .then(() => {
    console.log('Connected!')
})
  .catch((err) => {
    console.log('Connection error:', err)
  })