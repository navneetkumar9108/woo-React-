import React from "react";
import assets from "../../assets/assets";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import SearchInput from "./SearchInput";
import { ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  return (
    <header className=" bg-white sticky top-0 shadow-md shadow-gray-200 z-40 border-b border-transparent outline-gray-950/10 outline">
      <div className=" flex items-center justify-between py-3 px-12 mx-60">
        <Logo />

        <nav className="flex items-center justify-between text-sm text-gray-500 gap-6 px-4">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="flex items-center justify-end w-40 gap-4 flex-1 ml-auto">
          <SearchInput />
          <div className="flex items-center gap-4  ">
            {/* <img src={assets.person_icon} alt="person" /> */}
            {/* <img src={assets.person_icon} alt="Cart" /> */}
            <User size={24} color="#101828 " strokeWidth={2} />
            <ShoppingCart size={24} color="#101828 " strokeWidth={2} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
