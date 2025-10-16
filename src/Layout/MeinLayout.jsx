import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Pages/Navbar";


const MeinLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default MeinLayout;
