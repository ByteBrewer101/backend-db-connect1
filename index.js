const express = require("express");
const { default: mongoose } = require("mongoose");
const { userModel } = require("./models");
const jwt = require('jsonwebtoken')
const PORT = 5000;
const SECRET = "secret"
const app = express()
app.use(express.json())
async function connectDb(){

  const conn = await mongoose.connect("mongodb://localhost:27017/auth");
console.log("db connected");
}
connectDb()


//signup 
//singin 

app.post('/signup',async(req,res)=>{

  try{


    const {email , password} = req.body;

    const currUser = await userModel.findOne({email})

    if(currUser){
      return res.json({
        msg : "user already exists"
      })
    }else {
      const currUser = await userModel.create({
        email,
        password
      })

      const currUser2 = {
        email : currUser.email
        // password : currUser.password
      }

      const currToken = jwt.sign(currUser2,SECRET)
     





      return res.json({
        msg : "user created successfully",
        token : `Bearer ${currToken}`
      })
    }





  }catch(e){
    res.status(500).json({
      msg : "error"
    })
  }




})


app.post('/signin',async(req,res)=>{
  try{

    const {email,password} = req.body

    const currUser = await userModel.findOne({
      email,
      password
    })

    if(currUser){
      //jwt res
      const curruser2 = {
        email : currUser.email

      }

      const currToken = jwt.sign(curruser2,SECRET)

      return res.json({
        msg :"user found",
        token : `Bearer ${currToken}`
      })



    }else{
      //error user not found
      
      return res.json({
        msg :"error user not found"
      })
    }



  }catch(e){
    res.status(500).json({
      msg : "error"
    })
  }
})




app.listen(PORT,()=>{
console.log("running on "+ PORT);
})