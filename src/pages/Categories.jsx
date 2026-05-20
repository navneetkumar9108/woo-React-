import React from "react";
import { categories } from "../assets/assets";
import { Link } from "react-router-dom";

const Categories = () => {
  return (
    <div className="mx-60  px-12">
      <div className="grid grid-cols-4 gap-8 my-6">
        {categories.map((cat, index) => (
          <Link
            key={index}
            className="relative flex overflow-hidden justify-center"
          >
            <img
              src={cat.img}
              alt=""
              className=" object-cover rounded-xl w-[440px] h-[400px]"
            />
            <h3 className="absolute z-10 bottom-2 text-sm font-semibold text-white capitalize">
              {cat.label}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
