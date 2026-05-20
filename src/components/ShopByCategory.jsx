import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { categories } from "../assets/assets";

const ShopByCategory = () => {
  // const [d, setD] = useState([]);

  // const data = async () => {
  //   const { data } = await axios.get("https://fakestoreapi.com/products");
  //   console.log(data);
  //   setD(data);
  // };

  // useEffect(function () {
  //   data();
  // }, []);

  const navigate = useNavigate();

  return (
    <div className="mx-60 my-16 px-12">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Shop by Category</h2>
        <button
          className="cursor-pointer"
          onClick={() => navigate("/categories")}
        >
          View All
        </button>
      </div>
      <div className="grid grid-cols-6 gap-4 mt-8">
        {categories.slice(0, 6).map((cat, index) => (
          <Link
            key={index}
            className="relative flex overflow-hidden justify-center"
          >
            <img
              src={cat.img}
              alt=""
              className=" object-cover rounded-xl w-[220px] h-[248px]"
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

export default ShopByCategory;
