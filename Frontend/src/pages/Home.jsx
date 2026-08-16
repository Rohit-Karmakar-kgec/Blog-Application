import { React, useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SlideShow from "../components/SlideShow";
import HeroSection from "../components/HeroSection";
import { get_All_posts } from "../api/post_Service";
import BlogList from "../components/BlogList";

export default function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.userData);
  // console.log(user);

  // fetch blog data
  const [blogData, setBlogData] = useState();
  useEffect(() => {
    (async () => {
      try{
        setBlogData(await get_All_posts());
      } catch (error) {
        console.error("Error fetching blog data:", error);
      }
    })();
  }, []);

  const blogRef = useRef(null);
  const theme = useSelector((state) => state.layout.theme);

  return (
    <>
      <div className="flex flex-col w-full"
      style={{background: theme.bg}}
      >
        <HeroSection
          scrollDown={() => {
            blogRef.current?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <SlideShow />
      {/* Heading */}
      <h2 className="text-4xl font-bold mt-8 text-center"
      style={{color: theme.text}}
      >Latest Blogs</h2>

        <BlogList ref={blogRef} blogs={blogData} />
      </div>
    </>
  );
}
