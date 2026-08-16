import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { get_Post_By_Id } from '../api/post_Service';
import { getUserById } from '../api/auth_Service';
import EditPostForm from '../components/EditPostForm';

export default function Edit() {
    const { blog_id } = useParams()

  const [blog, setBlog] = useState();
  const [author, setAuthor] = useState();
  useEffect(() => {
    (async () => {
      const blogData = await get_Post_By_Id(blog_id)
      setBlog(blogData)
    })()
  }, []);

  if(!blog) return null
    return(
        <EditPostForm blog = {blog}/>
    )
}
