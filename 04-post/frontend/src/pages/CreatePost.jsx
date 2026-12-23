
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
  const [image, setImage] = useState(null)
  const [caption, setCaption] = useState('')
  const navigate=useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log({ image, caption });

    const formData=new FormData();
    formData.append("image",image)
    formData.append("caption",caption);

    

    try{
      const res=await axios.post("http://localhost:3000/create-post",formData);
      // console.log(res.data);
      navigate("/feed")

    } catch (error) {
      console.log(error)
    }

  }

  return (
    <div className="create-container">
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <input
          type="text"
          placeholder="Enter caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          required
        />

        <button type="submit">Submit Post</button>
      </form>
    </div>
  )
}

export default CreatePost
