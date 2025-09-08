const express = require("express")
const { ApiRouter } = require("./api/apiRouters")
const PORT = 5000
const app = express()
app.use(express.json())
app.use("/api-v1",ApiRouter)
app.listen(PORT,()=>{
    console.log("running on ",PORT);
})