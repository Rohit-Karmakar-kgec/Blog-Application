import { React, useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SlideShow from "../components/SlideShow";
import HeroSection from "../components/HeroSection";
import { get_Post_By_User_Id } from "../api/post_Service";
import BlogList from "../components/BlogList";

export default function MyBlogs() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.userData);
  // console.log(user);

  // fetch blog data
  const [blogData, setBlogData] = useState();
  useEffect(() => {
    (async () => {
      setBlogData(await get_Post_By_User_Id());
    })();
  }, []);

  const blogRef = useRef(null);
  const theme = useSelector((state) => state.layout.theme);

  return (
    <>
        <BlogList ref={blogRef} blogs={blogData} />
    </>
  );
}
