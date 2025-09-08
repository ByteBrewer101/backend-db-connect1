const express = require("express")

const dataRouter = express.Router()

dataRouter.post("/create",(req,res)=>{
    return res.json({
        alert: `created by ${req.userData}`,
        msg : "you hit the create route"
    })
})

dataRouter.get("/get", (req, res) => {
  return res.json({
    msg: "you hit the get route",
  });
});


module.exports={
    dataRouter
}

