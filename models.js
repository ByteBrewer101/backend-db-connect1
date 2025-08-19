const { default: mongoose } = require("mongoose");

const todoSchema = new mongoose.Schema({
    title : String,
    desc : String
})


const todoModel = mongoose.model('todoSchema',todoSchema)

module.exports = {
    todoModel
}