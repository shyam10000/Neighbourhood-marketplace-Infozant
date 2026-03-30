import {useEffect,useState} from "react"
import API from "../services/api"

function Services(){

 const [services,setServices] = useState([])
 const [form,setForm] = useState({
  title:"",
  description:""
 })

 const fetchServices = async()=>{
  const res = await API.get("/services")
  setServices(res.data)
 }

 useEffect(()=>{
  fetchServices()
 },[])

 const handleChange=(e)=>{
  setForm({...form,[e.target.name]:e.target.value})
 }

 const createService=async(e)=>{
  e.preventDefault()

  await API.post("/services",form)

  fetchServices()
 }

 return(

  <div className="page">

   <h2>Community Services</h2>

   <form onSubmit={createService} className="form-container">

    <input name="title" placeholder="Service Name" onChange={handleChange}/>
    <input name="description" placeholder="Description" onChange={handleChange}/>

    <button>Add Service</button>

   </form>

   <div className="grid">

   {services.map(service=>(
    <div className="card" key={service._id}>

     <h3>{service.title}</h3>
     <p>{service.description}</p>

    </div>
   ))}

   </div>

  </div>
 )
}

export default Services