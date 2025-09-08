function Signin(req,res){

    res.json({
        msg : "i am signin"
    })

}

function Signup(req, res) {
  res.json({
    msg: "i am signup",
  });
}


module.exports = {
    Signin,
    Signup
}