import { React, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../api/auth_Service"
import { logout } from "../features/authSlice";
import SlideShow from "../components/SlideShow";
import HeroSection from "../components/HeroSection";
import { get_All_posts } from "../api/post_Service";
import BlogList from "../components/BlogList";

export default function Home() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.userData)
  // console.log(user);

  const [blogData, setBlogData] = useState()
  useEffect(() => {
    (async () => {
      setBlogData(await get_All_posts())
    })()
    
  }, []);
  
  return (
    <>
      <div className="flex flex-col w-full">
        <HeroSection/>
      {/* <SlideShow/> */}
      <BlogList blogs= {blogData}/>
      </div>
    </>
  )
}
