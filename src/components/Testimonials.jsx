import React from "react";
import { DiResponsive } from "react-icons/di";
import Slider from "react-slick";

let TestimonialData = [
  {
    id: 1,
    text: "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboreatque magni dolores laborum nobis eaque numquam tempore odio",
    name: "Abubakr",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    text: "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboreatque magni dolores laborum nobis eaque numquam tempore odio",
    name: "Abubakr",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    text: "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboreatque magni dolores laborum nobis eaque numquam tempore odio",
    name: "Abubakr",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 4,
    text: "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboreatque magni dolores laborum nobis eaque numquam tempore odio",
    name: "Abubakr",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 5,
    text: "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboreatque magni dolores laborum nobis eaque numquam tempore odio",
    name: "Abubakr",
    img: "https://picsum.photos/101/101",
  },
];
// ? في حالة لو كنت عاوز السلايدر يبقا زي الشريط مش بيقف

// var settings = {
//   dots: false,
//   arrows: false,
//   infinite: true,
//   speed: 4000,
//   slidesToShow: 3,
//   slidesToScroll: 1,
//   autoplay: true,
//   autoplaySpeed: 0,
//   cssEase: "linear",
//   pauseOnHover: false,
//   pauseOnFocus: false,
//   responsive: [
//     {
//       breakpoint: 1024,
//       settings: {
//         slidesToShow: 2,
//       },
//     },
//     {
//       breakpoint: 640,
//       settings: {
//         slidesToShow: 1,
//       },
//     },
//   ],
// };

// ? هنا السلايدر العادي

var settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  cssEase: "linear",
  pauseOnHover: true,
  pauseOnFocus: true,
  responsive: [
    {
      breakpoint: 10000,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const Testimonials = () => {
  return (
    <div className="py-10">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary mb-3">
            What Our Custmoers Are Saying
          </p>
          <h1
            data-aos="fade-up"
            className="text-3xl font-bold mb-2 dark:text-white"
          >
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
            atque magni dolores laborum nobis eaque numquam tempore odio
          </p>
        </div>
        {/* Testimonial Card */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data) => (
              <div key={data.id} className="px-3 my-4">
                <div className="flex flex-col gap-4 shadow-lg py-8 px-6  rounded-xl dark:bg-gray-900 bg-primary/10 relative">
                  <div className="mb-4">
                    <img
                      src={data.img}
                      alt=""
                      className="rounded-full w-20 h-20"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-4">
                      <p className="text-xs text-gray-500">{data.text}</p>
                      <h1 className="font-bold text-black/80 dark:text-white text-xl">
                        {data.name}
                      </h1>
                    </div>
                  </div>
                  <p className="text-black/20 text-9xl font-serif absolute -top-10 right-5 dark:text-white">
                    ,,
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
