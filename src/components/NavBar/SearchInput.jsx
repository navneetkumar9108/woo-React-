import React from "react";
import { Search } from "lucide-react";

const SearchInput = () => {
  return (
    <>
      <form action="" className="max-w-80 w-[70%] shadow-xs">
        <div className="flex items-center pl-2 text-gray-500 rounded-md border border-gray-300 shadow-inner shadow-gray-200">
          <Search />
          <input
            type="text"
            placeholder="Search Products..."
            className=" p-2 pl-10 text-sm outline-none "
          />
        </div>
      </form>
    </>
  );
};

export default SearchInput;
