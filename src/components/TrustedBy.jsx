import React from "react";
import { logo_icon } from "../assets/assets";

const TrustedBy = () => {
  return (
    <div className="flex items-center justify-between  flex-wrap gap-10 mx-60 my-16 px-12">
      {logo_icon.map((logo, index) => (
        <img src={logo} alt="logo" key={index} className="" size="" />
      ))}
    </div>
  );
};

export default TrustedBy;
