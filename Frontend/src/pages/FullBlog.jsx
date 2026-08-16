import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { get_All_Comments, get_Post_By_Id } from "../api/post_Service";
import { getUserById } from "../api/auth_Service";
import BlogCard from "../components/BlogCard";
import CommentSection from "../components/CommentSection";

// ── Main component ─────────────────────────────────────────
export default function FullBlog({ dark = false }) {
  const { blog_id } = useParams()
  const [blog, setBlog] = useState();
  const [author, setAuthor] = useState();
  const [comments, setcomments] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const blogdata = await get_Post_By_Id(blog_id)
        setBlog(blogdata)
  
        const authorData = await getUserById(blogdata.owner)
        setAuthor(authorData)
  
        const commentData = await get_All_Comments(blog_id)
        setcomments(commentData.data)
      } catch (error) {
        console.log(error.messege)
      }
      // console.log("full blog: ", comments)
    })()
  }, []);



    const theme = useSelector((state) => state.layout.theme);


  if(!blog || !author) return null

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-lora { font-family: 'Lora', Georgia, serif; }
        .font-sans-dm { font-family: 'DM Sans', sans-serif; }
        .action-btn { transition: all 0.2s ease; }
        .action-btn:hover { transform: scale(1.08); }
        .comment-scroll { scrollbar-width: thin; scrollbar-color: rgba(156,163,175,0.3) transparent; }
      `}</style>

      <div className={`min-h-screen font-sans-dm transition-colors duration-300`}
      style={{background: theme.bg}}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-10">

          {/* ── Two-column layout ── */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">

            {/* ════════════════════════════════
                LEFT — Reading section
            ════════════════════════════════ */}
            <BlogCard blog={blog} author={author}/>

            {/* ════════════════════════════════
                RIGHT — Comments section
            ════════════════════════════════ */}
            <CommentSection comments={comments}/>
          </div>
        </div>
      </div>
    </>
  );
}