const router = require("express").Router()
const Service = require("../models/Service")
const auth = require("../middleware/authMiddleware")

router.get("/",async(req,res)=>{
 const services = await Service.find().sort({createdAt:-1})
 res.json(services)
})

router.post("/",auth,async(req,res)=>{

 const {title,description} = req.body

 const service = new Service({
  title,
  description,
  provider:req.user.id
 })

 await service.save()

 res.json(service)

})

module.exports = router