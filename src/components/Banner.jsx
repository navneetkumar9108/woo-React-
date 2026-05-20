import React from "react";
import assets from "../assets/assets";

const Banner = () => {
  return (
    // <div className="relative">
    //   <img
    //     src={assets.hero_4}
    //     alt=""
    //     className="object-cover h-[640px] w-full absolute -z-1"
    //     width="1400"
    //     height="800"
    //   />
    //   <div className="absolute   flex flex-col  justify-center  mx-60 px-12 ">
    //     <h1 className="text-3xl font-bold">Just landed.</h1>
    //     <h2 className="text-lg font-bold">The New Year Collection</h2>
    //     <p>
    //       Our latest collection is here. Discover the latest trends and styles
    //       for the new year.
    //     </p>
    //     <div>
    //       <button className="bg-gray-800 font-bold text-white rounded-xl px-6 py-3">
    //         Shop Now
    //       </button>
    //     </div>
    //   </div>
    // </div>
    <div className="relative mx-auto h-[640px]">
      <img
        src={assets.hero_4}
        alt=""
        className="object-cover h-full w-full"
        width="1400"
        height="800"
      />
      <div className="absolute inset-0 flex flex-col justify-center mx-60 px-12 gap-3">
        <h1 className="text-6xl font-bold text-gray-900">Just landed.</h1>
        <h2 className="text-3xl font-bold text-gray-900">
          The New Year Collection
        </h2>
        <p className="text-gray-600 text-sm max-w-xs">
          Our latest collection is here. Discover the <br /> latest trends and
          styles for the new year.
        </p>
        <div>
          <button className="bg-gray-900 font-bold text-white rounded-lg px-6 py-3 text-sm hover:bg-gray-700 transition">
            Shop now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
