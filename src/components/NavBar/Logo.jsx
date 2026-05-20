import React from "react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <>
      <div className="flex items-center text-lg font-bold">
        <Link to="/" className="flex items-center w-40">
          {/* <img src={assets.content_icon} alt="logo" className=" " /> */}
          <h3>Woo</h3>
        </Link>
      </div>
    </>
  );
};

export default Logo;
