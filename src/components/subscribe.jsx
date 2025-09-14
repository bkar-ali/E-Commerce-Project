import React from "react";
import Banner from "../assets/pattern.jpg";

let BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

let Subscribe = () => {
  return (
    <div
      data-aos="zoom-in"
      className="bg-gray-100  text-white bt-20"
      style={BannerImg}
    >
      <div className="container backdrop-blur-sm py-10">
        <div className="space-y-6 max-w-xl mx-auto">
          <h1 className="text-2xl !text-center sm:text-left sm:text-4xl font-semibold">
            Get Notified About New Products
          </h1>
          <input
            data-aos="fade-up"
            type="text"
            placeholder="Enter Your Email"
            className="w-full p-3"
          />
        </div>
      </div>
    </div>
  );
};
export default Subscribe;
