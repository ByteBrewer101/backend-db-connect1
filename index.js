const express = require("express");
const { default: mongoose } = require("mongoose");
const { todoModel } = require("./models");

const app = express();
const port = 5000;
const URI = "mongodb://localhost:27017/atharva";
app.use(express.json())

//connect to the database

//1. write a function 
//2. run the function before express server 
async function connectDb(){
  const conn = await mongoose.connect(URI)

  if(conn){
    console.log("db connected");
  }

}

connectDb()




app.post('/create',async (req,res)=>{

  const title = req.body.title
  const desc = req.body.desc

  const response = await todoModel.create({
    title,
    desc
  })

  res.json({
    msg :"created",
    response
  })



})


app.get("/getall", async (req, res) => {
  
  const allTodos = await todoModel.find({})

  res.json({
    msg : "success",
    allTodos
  })


});





app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
