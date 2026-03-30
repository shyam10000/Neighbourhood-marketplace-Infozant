const router = require("express").Router()
const Post = require("../models/Post")
const auth = require("../middleware/authMiddleware")

// Get posts
router.get("/",async(req,res)=>{
 const posts = await Post.find().sort({createdAt:-1})
 res.json(posts)
})

// Create post
router.post("/",auth,async(req,res)=>{

 const {title,description,price} = req.body

 const post = new Post({
  title,
  description,
  price,
  seller:req.user.id
 })

 await post.save()

 res.json(post)
})

// Delete post
router.delete("/:id",auth,async(req,res)=>{

 await Post.findByIdAndDelete(req.params.id)

 res.json({msg:"Post Deleted"})

})

module.exports = router