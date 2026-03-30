import { useState } from "react"
import axios from "axios"

function CreatePost(){

const [title,setTitle]=useState("")
const [description,setDescription]=useState("")
const [price,setPrice]=useState("")

const submitPost=()=>{

axios.post("http://localhost:5000/api/posts",{
title,
description,
price
})

alert("Item Posted!")

}

return(

<div className="form">

<h2>Sell Item</h2>

<input
placeholder="Item Title"
onChange={e=>setTitle(e.target.value)}
/>

<textarea
placeholder="Description"
onChange={e=>setDescription(e.target.value)}
/>

<input
placeholder="Price"
onChange={e=>setPrice(e.target.value)}
/>

<button onClick={submitPost}>Post Item</button>

</div>

)

}

export default CreatePost