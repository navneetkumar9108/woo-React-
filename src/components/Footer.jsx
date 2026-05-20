import React from "react";
import assets from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerLinks = [
    {
      title: "Information",
      links: ["About", "Careers", "Press", "FAQ's"],
    },
    {
      title: "Products",
      links: ["New Arrivals", "On Sale", "Top Rated", "Gift Cards"],
    },
    {
      title: "Customer Service",
      links: [
        "Contact Us",
        "Shipping & Returns",
        "Privacy Policy",
        "Terms & Conditions",
      ],
    },
    {
      title: "My Account",
      links: ["My Account", "Order History", "Wishlist", "Newsletter"],
    },
  ];
  return (
    <footer className="bg-white mx-60  px-12">
      {/* footer top */}
      <div className="flex justify-between  max-lg:flex-col gap-24 my-16">
        <div className="space-y-5 text-sm text-gray-700 dark:text-gray-400 mr-auto">
          <img src={assets.logo} className="w-32 sm:w-44" alt="" />
          <p className="max-w-md">
            WooNuxt is unmatched when it comes to performance and scalability.
            Reap the benefits of having a online store that out performs all of
            your competitors. You can edit components to display your own
            information just like the one you're reading now.
          </p>
          <select
            name="selectedFruit"
            className="mt-8 px-5 py-3 border-1 rounded-xl border-gray-300  shadow-gray-200 inline-flex"
          >
            <option value="apple">Apple</option>
            <option value="banana">Banana</option>
            <option value="orange">Orange</option>
          </select>
          {/* <ul className="flex gap-8">
            <li>
              <a className="hover:text-primary" href="#hero">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#our-work">
                Our work
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#contact-us">
                Contact Us
              </a>
            </li>
          </ul> */}
        </div>
        {footerLinks.map((section, index) => (
          <div key={index} className="flex flex-col">
            <h3 className="mb-1 font-semibold text-gray-900">
              {section.title}
            </h3>
            {section.links.map((link, i) => (
              <div key={i} className="flex flex-col text-sm text-gray-700">
                <Link className="py-1.5">{link}</Link>
              </div>
            ))}
          </div>
        ))}
      </div>
      <hr className="border-gray-300 dark:border-gray-600 my-6" />
      {/* footer bottom */}
      <div className="pb-6 text-sm text-gray-500 flex justify-between gap-4 flex-wrap">
        <p>WooNuxt v4.21.0 - by Scott Kennedy</p>
        <div className="flex items-center justify-between gap-4">
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
          <img src={assets.instagram_icon} alt="" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
