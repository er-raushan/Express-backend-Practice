import React, { useEffect, useState } from 'react'
import axios from 'axios'


const Feed = () => {
    const [posts, setposts] = useState([{
      id: 1,
      image: 'https://picsum.photos/400/250',
      caption: 'Beautiful day!'
    }])
useEffect(()=>{
    axios.get("http://localhost:3000/posts")
    .then((res)=>{
        console.log(res.data.post);
        setposts(res.data.post)
    
   });
},[])




  return (
    <div className="feed-container">
      <h2>Posts Feed</h2>

      {posts.map((post,idx)=>{
        return (<div className="post-card" key={idx}>
                    <img src={post.image} alt="Post" />
                    <p>{post.caption}</p>
                
                </div>
                )
      })}

    </div>
  )
}

export default Feed
