import React from "react";
import Navbar from "./components/NavBar/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Contact from "./pages/Contact";
import { Routes, Route } from "react-router-dom";
import Pdp from "./pages/Pdp";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Pdp />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
