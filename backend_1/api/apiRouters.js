const express = require("express")
const { authRouter } = require("./authRouter");
const { dataRouter } = require("./dataRouter");

const ApiRouter = express.Router()

//middleware
function sample(req,res,next){

    // const user = req.body.user
    const {user} = req.body
    //userinfo logic

    const userInfo = user

    req.userData = userInfo


    console.log(user,"is the current user");

    if(user.length == 0){
       return res.json({
            msg :"invalid user"
        })
    }
    else{

        next()
    }
}

ApiRouter.use("/auth",authRouter);
ApiRouter.use("/data",sample,dataRouter);

module.exports={
    ApiRouter
}



