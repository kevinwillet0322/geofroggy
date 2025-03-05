import React, { useState, useEffect } from "react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// Import thumbnails and backgrounds
import thumbnail1 from "../../public/images/testimonials/testimonial_thumbnail1.png";
import thumbnail2 from "../../public/images/testimonials/testimonial_thumbnail2.png";
import thumbnail3 from "../../public/images/testimonials/testimonial_thumbnail3.png";
import thumbnail4 from "../../public/images/testimonials/testimonial_thumbnail4.png";
import thumbnail5 from "../../public/images/testimonials/testimonial_thumbnail5.png";
import thumbnail6 from "../../public/images/testimonials/testimonial_thumbnail6.png";
import thumbnail7 from "../../public/images/testimonials/testimonial_thumbnail7.png";
import background1 from "../../public/images/testimonials/testimonial1.jpg";
import background2 from "../../public/images/testimonials/testimonial2.jpg";
import background3 from "../../public/images/testimonials/testimonial3.JPG";
import background4 from "../../public/images/testimonials/testimonial4.jpg";
import background5 from "../../public/images/testimonials/testimonial5.jpg";
import background6 from "../../public/images/testimonials/testimonial6.jpg";
import background7 from "../../public/images/testimonials/testimonial7.jpg";
const Thumbnails = [
  thumbnail1,
  thumbnail2,
  thumbnail3,
  thumbnail4,
  thumbnail5,
  thumbnail6,
  thumbnail7,
];
const Backgrounds = [
  background1,
  background2,
  background3,
  background4,
  background5,
  background6,
  background7,
];
function Info({ data }) {


  const [currentIndex, setCurrentIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    // centerMode: true,
    centerPadding: "60px",
    arrows: false,
    // beforeChange: (oldIndex, newIndex) => setCurrentIndex(newIndex), 
    // appendDots: (dots) => (
    //   <div>
    //     <ul style={{ display: "flex", alignItems: 'center', justifyContent: "center", gap: "10px" }}>
    //       {dots}
    //     </ul>
    //   </div>
    // ),
    // customPaging: (i) => (
    //   <div
    //     style={{
    //       width: 12, 
    //       height: 12,
    //       borderRadius: "50%",
    //       borderWidth: '2px',
    //       borderColor: 'white',
    //       backgroundColor: i === currentIndex ? "white" : "black", 
    //       opacity: i === currentIndex ? "100%" : "100%",
    //       transition: "all 0.3s ease-in-out",
    //     }}
    //   ></div>
    // ),
    responsive: [
      {
        breakpoint: 1024, // Tablet
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // Mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  // Change background every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % Backgrounds.length);
    }, 8000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="relative min-h-[500px] sm:min-h-[900px] h-screen w-full flex justify-center bg-gradient-to-br from-[#F9F8FF] via-[#EAF4FF] to-[#F9F8FF]">
      {/* Background Images with Smooth Transition */}
      <div className="absolute w-full h-full min-h-[500px] sm:min-h-[900px] overflow-hidden">
        {Backgrounds.map((item, index) => (
          <Image
            key={index}
            src={item}
            className={`absolute top-0 min-h-[500px] sm:min-h-[900px] left-0 w-full h-full object-cover transition-opacity duration-[2s] ${index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            layout="fill"
            priority={true}
            alt="Cultural Heritage Icon"
          />
        ))}
      </div>

      {/* React-Slick Carousel */}
      <div className="absolute w-full h-full flex flex-col gap-16 items-center justify-center sm:-translate-y-24 ">
        <div className="text-center">
          <h2 className="text-white text-5xl font-bold relative">
            Testimonials
            <span className="block w-12 h-1 bg-white mx-auto mt-2"></span>
          </h2>
        </div>
        <div className="w-full max-w-5xl">
          <Slider {...settings}>
            {data.map((testimonial, index) => (
              <div key={index} className="px-3">
                <div className="bg-white/20 backdrop-blur-xl p-6 text-left rounded-lg shadow-lg border border-white/30 min-h-[400px] flex flex-col justify-between">
                  {/* Quote Icon */}
                  <div className="text-white text-5xl">“</div>

                  {/* Testimonial Text */}
                  <p className="text-white text-base flex-grow">
                    {testimonial.content}
                  </p>

                  {/* Profile Info */}
                  <div className="flex items-center justify-start mt-4">
                    <Image
                      src={testimonial.featured_image.thumbnail}
                      width={50}
                      height={50}
                      className="rounded-full border-2 border-white"
                      alt={testimonial.name}
                    />
                    <div className="ml-3 text-white flex flex-col items-start">
                      <p className="font-bold">{testimonial.title}</p>
                      <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                          <span
                            key={i}
                            className={`text-[#A5F632] text-lg ${i < testimonial.rating ? "opacity-100" : "opacity-30"
                              }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-sm opacity-80">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

      </div>
      {/* Thumbnail Grid */}
      <div className="absolute bottom-0 w-full grid grid-cols-7 h-full flex items-end">
        {Thumbnails.map((item, index) => (
          <Image
            key={index}
            src={item}
            className="w-full h-full sm:block hidden object-cover"
            layout="intrinsic"
            priority={true}
            alt="Cultural Heritage Icon"
          />
        ))}
      </div>
    </div>
  );
}

export default Info;
