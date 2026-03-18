import { React, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../api/auth_Service"
import { logout } from "../features/authSlice";

export default function Home() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.userData)
  // console.log(user);
  

  const handleLogout = () => {
    logoutUser(user)
    dispatch(logout())
    navigate('/')
  }
  return (
    <>
    <button type="button" onClick={handleLogout}>logout</button>
    {user ? <h1>Welcome, {user.fullname}!</h1> : <h1>Loading...</h1>}
    <Link to="gallery">visit gallery</Link>
    </>
  )
}
