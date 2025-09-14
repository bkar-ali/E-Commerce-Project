import React from "react";
import Img1 from "../assets/women2.jpg";
import { CiLock } from "react-icons/ci";
import { MdOutlineMessage } from "react-icons/md";
import { FaAmazonPay } from "react-icons/fa";
import { BiSolidOffer } from "react-icons/bi";

function Banner() {
  let iconsData = [
    {
      id: 1,
      icon: <CiLock />,
      title: "Quality Products",
      back: "bg-purple-300/50",
    },
    {
      id: 2,
      icon: <MdOutlineMessage />,
      title: "Fast Delivry",
      back: "bg-orange-300/50",
    },
    {
      id: 3,
      icon: <FaAmazonPay />,
      title: "Easy Payment Method",
      back: "bg-green-300/50",
    },
    {
      id: 4,
      icon: <BiSolidOffer />,
      title: "Get Offers",
      back: "bg-yellow-300/50",
    },
  ];
  return (
    <div className="dark:bg-gray-950">
      <div className="container">
        <div className="w-full flex flex-col md:flex-row items-center gap-20 py-8">
          {/* Image Section */}
          <div className="w-full md:w-1/2" data-aos="zoom-in">
            <img
              src={Img1}
              alt=""
              className=" max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover "
            />
          </div>
          {/* Info Section */}
          <div className="w-full md:w-1/2 space-y-4">
            <h1
              data-aos="fade-up"
              className="font-bold text-4xl pb-4 dark:text-white"
            >
              Winter Sale Upto 50% Off
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-400 tracking-wide leading-5"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque,
              magnam consequuntur alias fugiat inventore cum numquam quisquam
              iste nemo natus obcaecati
            </p>
            <ul className="space-y-10" data-aos="fade-up" data-aos-delay="300">
              {iconsData.map((data) => (
                <li key={data.id}>
                  <div className="flex">
                    <div className={`${data.back} p-3 rounded-full`}>
                      {data.icon}
                    </div>
                    <span className="ml-4 flex items-center dark:text-white">
                      {data.title}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
