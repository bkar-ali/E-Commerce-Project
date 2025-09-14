import React, { useState, useEffect } from "react";
import Logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";

let Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/#",
  },
  {
    id: 5,
    name: "Electronics",
    link: "/#",
  },
];

let DropdownLinks = [
  {
    id: 1,
    name: "Trending Products",
    link: "/#",
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/#",
  },
  {
    id: 3,
    name: "Top Rated",
    link: "/#",
  },
];

function Navbar() {
  // ? راجع الحتة دي تاني وذاكرها كويس عشان هتحتاجها في مشاريع كتير قدام (حركة Nav)
  let [showNav, setShowNav] = useState(true);
  let [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let LastScrollY = window.scrollY;

    let handelScroll = () => {
      let currentScrollY = window.scrollY;
      // * If At The Top
      if (currentScrollY <= 10) {
        setAtTop(true);
        setShowNav(true);
      } else {
        setAtTop(false);
      }

      if (currentScrollY > 15 && currentScrollY > LastScrollY) {
        setShowNav(false);
      } else if (currentScrollY < LastScrollY) {
        setShowNav(true);
      }
      LastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handelScroll);

    return () => {
      window.removeEventListener("scroll", handelScroll);
    };
  }, []);

  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* Upper Navbar */}
      <div
        //  className="bg-primary/40 py-2"
        className={`bg-[#ffdda9] dark:bg-[#68481b] p-1 fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
          showNav ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} alt="logo" className="w-10"></img>
              Shopsy
            </a>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className=" relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="w-[200px] sm:w-[200px] group-hover:w-[300px] border border-gray-300 transition-all duration-300 rounded-full px-2 py-1 focus:outline-none focus:border-1 focus:border-orange-400 dark:bg-gray-800 dark:border-gray-800"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>
            {/* Order Button */}
            <button
              onClick={() => {}}
              className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
            >
              <span className="group-hover:block hidden transition-all duration-200">
                Order
              </span>
              <FaCartShopping className="text-xl text-white cursor-pointer" />
            </button>
            {/* Dark Mode Switch */}
            <div>
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* Lower Navbar */}
      <div
        // className="flex justify-center"
        className={`mt-[37px] p-2 flex justify-center transition-all duration-300 ${
          atTop ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <ul className="sm:flex hidden  items-center gap-4">
          {Menu.map((data) => {
            return (
              <li key={data.id}>
                <a
                  href={data.link}
                  className="inline-block px-4 hover:text-primary duration-200"
                >
                  {data.name}
                </a>
              </li>
            );
          })}
          {/* // ? You Can Do IT With out Return 
           {Menu.map((data) => (
            <li key={data.id}>
              <a href={data.link}>{data.name}</a>
            </li>
          ))} */}
          {/* Dropdown & Links */}
          <li className="group relative cursor-pointer">
            <a href="#" className="flex items-center gap-[2px] py-2 ">
              Trending Products
              <span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
              </span>
            </a>
            <div className="absolute z-[999] hidden group-hover:block w-[150px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a
                      href={data.link}
                      className="inline-block rounded-md p-2 w-full hover:bg-primary/20"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
