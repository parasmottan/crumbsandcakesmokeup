import React, { useState, useRef, useEffect } from "react"; // useState aur useRef ko import kiya
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function Page4Ele() {
  // 1. Data ko ek structure mein daala (Image, Title, Price, Description)
  const slideData = [
    {
      img: "scroll1.jpg",
      title: "Birthday Cake for Parents",
      price: "2000.45",
      desc: "A memorable cake for your loved ones",
    },
    {
      img: "scroll2.jpg",
      title: "Anniversary Special Cake",
      price: "2500.00",
      desc: "Celebrate your special day in style",
    },
    {
      img: "scroll3.jpg",
      title: "Chocolate Truffle Delight",
      price: "1850.50",
      desc: "For the ultimate chocolate lovers",
    },
    {
      img: "scroll4.jpg",
      title: "Fresh Fruit Fantasy",
      price: "2200.75",
      desc: "A healthy and tasty treat for all",
    },
  ];

  // 2. Slider ko control karne ke liye ek ref banaya
  const sliderRef = useRef(null);
  
  // 3. Current slide ka index track karne ke liye state banayi
  const [currentSlide, setCurrentSlide] = useState(0);
 const [slide, setSlide] = useState(2)

  useEffect(() => {
  
    if (window.innerWidth >= 768) {
    setSlide(2)
    } else {
      setSlide(1);
  }
}, []);


  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: slide, 
   
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    // 4. Slide change hone par current index update karne ke liye callback
    afterChange: (index) => {
      setCurrentSlide(index);
    },
  };

  // 5. SVG click handlers
  const goToNext = () => {
    sliderRef.current.slickNext();
  };

  const goToPrev = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <div className="absolute md:top-30 w-full h-[80%]  md:-ml-0 -ml-10 flex flex-col md:justify-center md:gap-7 md:items-center">
      {/* Left Side Content - Ab ye dynamic hai */}
      <div className="md:w-[45%]  h-full flex md:bottom-0 -bottom-70 flex-col justify-center items-start absolute md:left-9 md:-top-35">
        <h1
          style={{
            fontFamily: "WhiteMilk",
            // letterSpacing: "-4px",
            lineHeight: "1",
          }}
          className="uppercase md:text-[3vw] text-3xl md:ml-0 ml-7 md:mt-0 mt-10 bg-transparent text-[#D3A0AA]"
        >
          {/* Title ko state se link kiya */}
          {slideData[currentSlide].title}
        </h1>

        <p
          style={{ fontFamily: "Karla", fontSize: "1.3vw", lineHeight: "0.8" }}
          className="text-[#D3A0AA] font-thin"
        >
          {/* Price aur Description ko state se link kiya */}
          from <span className="font-medium text-sm md:ml-0 md:mt-0 ml-6 md:text-lg">RS.{slideData[currentSlide].price}</span> <br />{" "}
          <span className="font-normal text-sm md:ml-0 ml-9 md:text-lg">
            {slideData[currentSlide].desc}
          </span>{" "}
        </p>

        <button
          className="
            relative overflow-hidden bg-[#d3a0aa80] border-2 border-[#D3A0AA] text-white 
            py-2 px-6 md:ml-0 ml-9 text-xl rounded-lg cursor-pointer
            before:absolute before:top-0 before:left-0 before:h-full before:w-0
            before:bg-[#D3A0AA] before:transition-all before:duration-500 before:z-0
            hover:before:w-full mt-10
          "
        >
          <span className="relative z-3">view this item</span>
        </button>

        {/* --- SVG Controls --- */}
        <div className="w-full flex items-start justify-start absolute md:bottom-20 md:-mb-5 bottom-100 z-9 md:ml-0 ml-6 md:mt-20 md:gap-10 gap-5 h-fit">
          <svg
            onClick={goToPrev} // 6. Previous slide ke liye function call
            className="md:w-30 w-15 rotate-180 text-[#D3A0AA] cursor-pointer" // cursor-pointer add kiya
            width="100%"
            height="100%"
            viewBox="0 0 87 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Path data same as before */}
             <path d="M73.9405 15.5798C67.8271 15.5942 61.7368 15.604 55.6182 15.599C49.2526 15.5939 42.8969 15.5409 36.5311 15.5347C29.5953 15.5278 22.748 15.6503 15.8327 15.6333C13.8918 15.6285 11.9083 15.6522 10.0137 15.6904C9.24571 15.7059 8.54495 15.74 7.75851 15.7403C6.24475 15.741 3.17103 15.8489 2.00017 15.7209" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path><path d="M52.5515 0.611275C56.7643 4.28479 62.0228 6.37396 67.1812 8.46533C72.5159 10.5791 77.9261 12.4459 83.3908 14.314C83.774 14.433 84.1082 14.6731 84.3434 14.9982C84.5786 15.3233 84.702 15.7159 84.6952 16.117C84.6883 16.5182 84.5516 16.9063 84.3055 17.2232C84.0594 17.5401 83.7172 17.7687 83.3302 17.8746C77.6957 19.1701 72.1968 20.9971 66.9074 23.331C61.8456 25.7421 57.1283 28.818 52.8802 32.4772C52.6409 32.6763 52.3389 32.7847 52.0275 32.7831C51.7161 32.7816 51.4153 32.6703 51.1778 32.4688C50.9404 32.2672 50.7817 31.9885 50.7296 31.6815C50.6776 31.3744 50.7354 31.0589 50.8931 30.7903C57.652 20.3716 71.1382 17.5138 82.2891 14.2952L82.2285 17.8558C79.4811 16.9975 76.6727 16.1808 73.9039 15.2515C68.2534 13.4958 62.8248 11.0928 57.7261 8.09041C55.0647 6.55116 52.7066 4.53908 50.7677 2.15311C50.5794 1.90415 50.4975 1.59057 50.5402 1.28133C50.5829 0.972087 50.7466 0.692428 50.9953 0.503787C51.2249 0.33311 51.5078 0.250056 51.7932 0.269578C52.0786 0.2891 52.3476 0.409926 52.5518 0.610273L52.5515 0.611275Z" fill="currentColor"></path>
          </svg>
          <svg
            onClick={goToNext} // 6. Next slide ke liye function call
            className="md:w-30 w-15 rotate-360 text-[#D3A0AA] cursor-pointer" // cursor-pointer add kiya
            width="100%"
            height="100%"
            viewBox="0 0 87 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Path data same as before */}
             <path d="M73.9405 15.5798C67.8271 15.5942 61.7368 15.604 55.6182 15.599C49.2526 15.5939 42.8969 15.5409 36.5311 15.5347C29.5953 15.5278 22.748 15.6503 15.8327 15.6333C13.8918 15.6285 11.9083 15.6522 10.0137 15.6904C9.24571 15.7059 8.54495 15.74 7.75851 15.7403C6.24475 15.741 3.17103 15.8489 2.00017 15.7209" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path><path d="M52.5515 0.611275C56.7643 4.28479 62.0228 6.37396 67.1812 8.46533C72.5159 10.5791 77.9261 12.4459 83.3908 14.314C83.774 14.433 84.1082 14.6731 84.3434 14.9982C84.5786 15.3233 84.702 15.7159 84.6952 16.117C84.6883 16.5182 84.5516 16.9063 84.3055 17.2232C84.0594 17.5401 83.7172 17.7687 83.3302 17.8746C77.6957 19.1701 72.1968 20.9971 66.9074 23.331C61.8456 25.7421 57.1283 28.818 52.8802 32.4772C52.6409 32.6763 52.3389 32.7847 52.0275 32.7831C51.7161 32.7816 51.4153 32.6703 51.1778 32.4688C50.9404 32.2672 50.7817 31.9885 50.7296 31.6815C50.6776 31.3744 50.7354 31.0589 50.8931 30.7903C57.652 20.3716 71.1382 17.5138 82.2891 14.2952L82.2285 17.8558C79.4811 16.9975 76.6727 16.1808 73.9039 15.2515C68.2534 13.4958 62.8248 11.0928 57.7261 8.09041C55.0647 6.55116 52.7066 4.53908 50.7677 2.15311C50.5794 1.90415 50.4975 1.59057 50.5402 1.28133C50.5829 0.972087 50.7466 0.692428 50.9953 0.503787C51.2249 0.33311 51.5078 0.250056 51.7932 0.269578C52.0786 0.2891 52.3476 0.409926 52.5518 0.610273L52.5515 0.611275Z" fill="currentColor"></path>
          </svg>
        </div>
      </div>

      {/* Right Side Carousel */}
      <div className="md:w-[55%] w-[100vw] absolute -right-2.5 md:-right-15 h-[100%] overflow-hidden">
        <Slider ref={sliderRef} {...settings}> {/* 7. Slider ko ref assign kiya */}
          {/* Ab yahan slideData se map kar rahe hain */}
          {slideData.map((slide, index) => (
            <div key={index} className="flex justify-center">
              <img
                src={slide.img} // image source ko dynamic kiya
                alt={slide.title}
                className="w-[96%] h-[100%] rounded-xl object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Page4Ele;