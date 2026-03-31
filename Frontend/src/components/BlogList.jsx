import React from "react";
import BlogPreviewCard from "./BlogPreviewCard";

const BlogList = ({ blogs }) => {
  
  if(!blogs) return null
  return (
    <section className="px-6 py-10 max-w-7xl mx-auto">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Latest Blogs</h2>

      {/* Grid Layout */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {
          blogs.map((blog, index) => (
            <BlogPreviewCard key={index} blog={blog} />
          ))
        }
      </div>
    </section>
  );
};

export default BlogList;
