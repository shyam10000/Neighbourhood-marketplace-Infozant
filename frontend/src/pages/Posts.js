import {useEffect,useState} from "react"
import API from "../services/api"

function Posts(){

 const [posts,setPosts] = useState([])
 const [form,setForm] = useState({
  title:"",
  description:"",
  price:""
 })

 const fetchPosts = async()=>{
  const res = await API.get("/posts")
  setPosts(res.data)
 }

 useEffect(()=>{
  fetchPosts()
 },[])

 const handleChange=(e)=>{
  setForm({...form,[e.target.name]:e.target.value})
 }

 const createPost=async(e)=>{
  e.preventDefault()

  await API.post("/posts",form)

  fetchPosts()
 }

 return(

  <div className="page">

   <h2>Marketplace</h2>

   <form onSubmit={createPost} className="form-container">

    <input name="title" placeholder="Item Name" onChange={handleChange}/>
    <input name="description" placeholder="Description" onChange={handleChange}/>
    <input name="price" placeholder="Price" onChange={handleChange}/>

    <button>Post Item</button>

   </form>

   <div className="grid">

   {posts.map(post=>(
    <div className="card" key={post._id}>

     <h3>{post.title}</h3>
     <p>{post.description}</p>
     <p>₹ {post.price}</p>

    </div>
   ))}

   </div>

  </div>
 )
}

export default Posts