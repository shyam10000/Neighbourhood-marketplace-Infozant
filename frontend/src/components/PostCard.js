function PostCard({post}){

return(

<div className="card">

<h3>{post.title}</h3>

<p>{post.description}</p>

<h4>₹ {post.price}</h4>

</div>

)

}

export default PostCard