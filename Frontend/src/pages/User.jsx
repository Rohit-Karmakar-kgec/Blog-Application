import React from "react";
import { Outlet } from "react-router-dom";
import SideNavbar from "../components/SideNavebar";

export default function User() {
  return (
    <>
    <div className="flex">
      <SideNavbar/>
      <Outlet/>
    </div>
    </>
  )
}