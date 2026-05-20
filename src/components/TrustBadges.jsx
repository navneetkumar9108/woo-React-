import React from "react";
import assets from "../assets/assets";

const TrustBadges = () => {
  const servicesData = [
    {
      title: "Free Shipping",
      description: "Free shipping on order over €50",
      img: assets.box,
    },
    {
      title: "Peace of Mind",
      description: "30 days money back guarantee",
      img: assets.moneyback,
    },
    {
      title: "100% Payment Secure",
      description: "Your payment are safe with us.",
      img: assets.secure,
    },
    {
      title: "Support 24/7",
      description: "24/7 Online support",
      img: assets.support,
    },
  ];
  return (
    <div className="grid grid-cols-4 mx-60 my-24 px-12 gap-4">
      {servicesData.map((service, index) => (
        <div
          key={index}
          className="flex items-center gap-8 p-8 rounded-lg bg-gray-200"
        >
          <img src={service.img} className="w-[60px] h-[60px]" />

          <div className="">
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-sm ">{service.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;
