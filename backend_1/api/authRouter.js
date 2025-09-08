const express = require("express");
const { Signin, Signup } = require("../controllers/authControllers");
const authRouter = express.Router();

authRouter.post("/signin", Signin);
authRouter.post("/signup",Signup);




module.exports = {
  authRouter,
};
