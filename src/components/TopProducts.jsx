import React from "react";
import Shirt1 from "../assets/shirt.png";
import Shirt2 from "../assets/shirt2.png";
import Shirt3 from "../assets/shirt3.png";
import { FaStar } from "react-icons/fa";

function TopProducts() {
  let Products = [
    {
      id: 1,
      img: Shirt1,
      product: "Casual Wear",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      delay: "600",
    },
    {
      id: 2,
      img: Shirt2,
      product: "Printed Shirt",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      delay: "600",
    },
    {
      id: 3,
      img: Shirt3,
      product: "Women Shirt",
      description: " Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      delay: "600",
    },
  ];
  return (
    <div className="dark:bg-gray-950 dark:text-white pt-4 pb-20">
      <div className="container">
        {/* Header Section */}
        <div className="text-left mb-24">
          <p data-aos="fade-up" className="text-sm text-primary mb-3">
            Trending Products
          </p>
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-3xl font-bold mb-2"
          >
            Top Rated Products
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-xs text-gray-400"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
            atque magni dolores laborum nobis eaque numquam tempore odio
          </p>
        </div>
        {/* Body Section */}
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center relative text-center">
            {/* Card Section */}
            {Products.map((data) => (
              <div
                data-aos="zoom-in"
                data-aos-delay={data.delay}
                key={data.id}
                className=" pb-5 max-w-[300px] relative shadow-xl rounded-2xl bg-white hover:bg-black/80 dark:bg-primary hover:text-white duration-100 group"
              >
                <div className="h-[140px]">
                  <img
                    src={data.img}
                    alt=""
                    className="max-w-[140px] mx-auto transform -translate-y-20 group-hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-4 text-center ">
                  <div className=" w-full flex items-center justify-center gap-1">
                    <FaStar className="text-yellow-500 dark:text-yellow-300" />
                    <FaStar className="text-yellow-500 dark:text-yellow-300" />
                    <FaStar className="text-yellow-500 dark:text-yellow-300" />
                    <FaStar className="text-yellow-500 dark:text-yellow-300" />
                  </div>
                  <h1 className=" text-xl font-bold">{data.product}</h1>
                  <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
                    {data.description}
                  </p>
                </div>
                <button
                  className="bg-primary dark:bg-red-900/40 hover:scale-105 duration-300 text-white px-4 py-1 rounded-full mt-4  group-hover:bg-white group-hover:text-primary"
                  //   onClick={handelOrderPopup}
                >
                  Order Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopProducts;
