import React from "react";
import Banner from "../components/Banner";
import TrustedBy from "../components/TrustedBy";
import ShopByCategory from "../components/ShopByCategory";
import TrustBadges from "../components/TrustBadges";
import PopularProduct from "../components/PopularProduct";

const Home = () => {
  return (
    <>
      <Banner />
      <TrustedBy />
      <ShopByCategory />
      <TrustBadges />
      <PopularProduct />
    </>
  );
};

export default Home;
