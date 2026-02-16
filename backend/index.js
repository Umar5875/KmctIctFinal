// Import
const express=require("express")
require("./connection")
var stuModel=require("./model/student")
var cors = require('cors')

//Initialize
const app = express()

//middleware
app.use(express.json())
app.use(cors())

//api create
app.get('/', (req, res) => {
  res.send('Hello  world!!!!!!!!!!!!!!!!!!!!!!!')
})


//api create3
app.post('/add', (req, res) => {
  stuModel(req.body).save()
  res.send("Student data added successfully")
})

//view
app.get('/view',async(req,res)=>{
    const data =await stuModel.find()
    res.send(data)
})

//delete
app.delete('/remove/:id',async(req,res)=>{
    await stuModel.findByIdAndDelete(req.params.id)
    res.send("Student data deleted successfully")
})

//update
app.put('/update/:id',async(req,res)=>{
    
    await stuModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("Student data updated successfully")
})

//port setting
app.listen(3004, () => {
  console.log('Server is running on http://localhost:3004')
})
