const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({

 title:String,
 description:String,
 price:Number,
 seller:String,

 createdAt:{
  type:Date,
  default:Date.now
 }

})

module.exports = mongoose.model("Post",postSchema)