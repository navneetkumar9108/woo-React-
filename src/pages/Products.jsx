import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [d, setD] = useState([]);

  const data = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    console.log(data);
    setD(data);
  };

  useEffect(function () {
    data();
  }, []);
  return (
    <div className="mx-60 my-8 px-12">
      <div className="grid grid-cols-4 gap-8 mt-8">
        {d.map((cat, index) => (
          <div key={index} className="">
            <Link className=" flex justify-center ">
              <img
                src={cat.image}
                alt=""
                className="object-cover rounded-lg w-[280px] h-[315px]"
              />
            </Link>
            <div className="p-2">
              <div>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-xl ${i < Math.round(cat.rating.rate) ? "text-yellow-400" : "text-gray-300"}`}
                  >
                    ★
                  </span>
                ))}

                <span className="text-sm text-gray-500 ml-1">
                  ({cat.rating.count})
                </span>
              </div>

              <h3 className="mb-2 font-light leading-tight text-gray-900">
                {cat.category}
              </h3>
              <span className="flex font-semibold text-sm">€ {cat.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
