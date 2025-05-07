import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import slide1 from "../../assets/pic-1.jpg";
import slide2 from "../../assets/pic-2.jpg";
import slide3 from "../../assets/pic-3.jpg";
// import { FaCircleArrowLeft, FaCircleArrowRight } from "react-icons/fa6";
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";

const images = [slide1, slide2, slide3];

// Custom arrow components
const SampleNextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 right-4 z-20 transform -translate-y-1/2 text-black cursor-pointer"
  >
    <MdOutlineArrowForwardIos size={30} />
  </div>
);

const SamplePrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 left-4 z-20 transform -translate-y-1/2  text-black cursor-pointer"
  >
    <MdOutlineArrowBackIos size={30} />
  </div>
);

const SimpleSlider = () => {
  const settings = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <div className="relative max-w-full lg:max-w-8xl mt-23 mx-auto overflow-hidden shadow-lg">
      {/* Custom Arrow Navigation */}
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden">
            <img
              src={src}
              alt={`slide-${index}`}
              className="w-full h-[calc(100vh-150px)] object-cover rounded-lg" // Adjusted height
            />
          </div>
        ))}
      </Slider>

      {/* Optional info below */}
      <div className="text-center text-gray-600 text-sm mt-4 py-2"></div>
    </div>
  );
};

export default SimpleSlider;
