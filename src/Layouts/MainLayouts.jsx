import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar"; // path adjust kor
import Footer from "../Components/Footer"; // path adjust kor

const MainLayouts = () => {
  return (
    <div>
      <Navbar />
      <div className="">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayouts;
