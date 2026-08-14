import React, { forwardRef } from "react";
import BlogPreviewCard from "./BlogPreviewCard";
import { useNavigate } from "react-router-dom";

const BlogList = forwardRef (({ blogs }, ref) => {
  const navigateTo = useNavigate()
  if(!blogs) return null
  return (
    <section ref={ref} className="px-4 py-10 max-w-7xl mx-auto">

      {/* Grid Layout */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {
          blogs.map((blog, index) => (
            <BlogPreviewCard key={index} blog={blog} onClick={()=>(navigateTo(blog._id))}/>
          ))
        }
      </div>
    </section>
  );
})

export default BlogList;
