import React, { useEffect, useState } from "react";
import axios from "axios";
import assets from "../assets/assets";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pdp = () => {
  const images = [assets.img1, assets.img2, assets.img3, assets.img4];
  const [cur, setCur] = useState(0);

  const prev = () => setCur((cur - 1 + images.length) % images.length);
  const next = () => setCur((cur + 1) % images.length);
  //   const [d, setD] = useState([]);

  //   const data = async () => {
  //     const { data } = await axios.get("https://fakestoreapi.com/products");
  //     console.log(data);
  //     setD(data);
  //   };

  //   useEffect(function () {
  //     data();
  //   }, []);
  return (
    <div className="mx-60 my-8 px-12">
      <div className="grid grid-cols-2 gap-10">
        {/* <ImageGallery /> left side */}
        {/* <ProductInfo /> right side */}
        {/* left side */}
        <div>
          {/* Main Image */}
          <div className="relative h-160 w-160">
            <img
              src={images[cur]}
              className="rounded-xl h-full w-full object-cover"
            />
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/25 rounded-full hover:bg-white shadow-md"
            >
              <ChevronLeft size={35} strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/25 rounded-full  hover:bg-white shadow-md"
            >
              <ChevronRight size={35} strokeWidth={1.5} />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-3">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setCur(i)}
                className={`w-16 h-16 rounded-lg cursor-pointer border-2
            ${cur === i ? "border-black" : "border-transparent"}`}
              />
            ))}
          </div>
        </div>
        {/* right side */}
        <div className="ml-16">
          <div className="flex justify-between mb-4 ">
            <div className="flex-1">
              <h3 className=" mb-2 text-2xl font-sesmibold">Woo Album #3</h3>
            </div>
            <div className="flex">
              <span className="font-semibold text-xl">€9.00</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Availability: </span>
            <span className="text-gray-600">In Stock</span>
          </div>
          <div className="flex items-center gap-2 mb-8">
            <span className="text-gray-400">SKU: </span>
            <span>WOO-ALBUM-3</span>
          </div>
          <div className="mb-8 font-light text-gray-400">
            <p>
              Pellentesque habitant morbi tristique senectus et netus et
              malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat
              vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit
              amet quam egestas semper. Aenean ultricies mi vitae est. Mauris
              placerat eleifend.
            </p>
          </div>
          <hr className="border-gray-300" />
          <div className="mt-12">
            <input
              type="number"
              value={1}
              className="border border-gray-400 rounded-md w-20 p-2 outline-hidden appearance-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pdp;
