import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

function Page5() {
  useEffect(() => {
    gsap.to(".amber-section", {
      yPercent: -50, // jitna zyada, utna fast lagega
      ease: "none",
      scrollTrigger: {
        trigger: ".amber-section",
        start: "top bottom", // jab wo screen ke niche se enter kare
        end: "bottom top",   // jab wo screen ke top se exit kare
        scrub: true          // smooth effect
      }
    });
  }, []);

  return (
    <div className='w-[100vw] h-[100vh] relative md:flex-row flex-col flex items-center md:justify-between md:px-20'>
      
      {/* Left side */}
      <div className='md:w-[50%] w-[100vw] h-full md:top-auto -ml-20 -bottom-100 md:bottom-auto absolute md:left-0 md:ml-15'>
        <div className='md:w-[80%] w-full  h-full flex md:gap-0  flex-col items-center justify-center relative top-15 '>
          <div className='md:w-[93%] w-[90%] h-[58%] overflow-hidden rounded-xl'>
            <img src="page5ele.jpeg" className='h-full w-full object-cover' alt="cakesforparties" />
            <h1 className= 'md:px-0 px-3 uppercase md:bottom-15 bottom-21 md:mt-0  text-4xl md:text-5xl text-[#D3A0AA] absolute' style={{ fontFamily: 'WhiteMilk', letterSpacing: '-5px' }}>PARTY CAKES</h1>
            <h3 className='md:text-xl md:px-0 px-4 text-[4.5vw] text-[#D3A0AA] absolute bottom-4 md:-bottom-5' style={{ fontFamily: 'Karla', letterSpacing: '-1px', lineHeight: '1.3' }}>
              Choose a seasonal flavour, stacked and frosted just for <br /> occasions !
            </h3>
            <Link to="/shop">

            <button className="absolute -bottom-15 md:ml-0 ml-4 md:-bottom-26 overflow-hidden bg-[#d3a0aa80] border-2 border-[#D3A0AA] text-white py-2 px-6 text-xl rounded-lg cursor-pointer before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:bg-[#D3A0AA] before:transition-all before:duration-500 before:z-0 hover:before:w-full mt-10">
              <span className="relative z-10">celebrate with cake</span>
            </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Right side accelerated scroll */}
      <div className='md:w-[50%] w-[100vw]  h-full -ml-20 md:ml-15 absolute md:-right-20 md:bottom-auto -top-15 md:top-auto amber-section'>
        <div className='md:w-[80%] w-full  h-full flex md:gap-0  flex-col items-center justify-center relative top-15'>
          <div className='md:w-[93%] w-[90%] h-[58%] overflow-hidden rounded-xl'>
            <img src="page5elee.jpeg" className='h-full w-full object-cover' alt="cookies" />
            <h1 className='md:px-0 px-3 uppercase md:bottom-15 bottom-21 md:mt-0  text-4xl md:text-5xl text-[#D3A0AA] absolute' style={{ fontFamily: 'WhiteMilk', letterSpacing: '-5px' }}>cookies</h1>
            <h3 className='md:text-xl md:px-0 px-4 text-[4.5vw] text-[#D3A0AA] absolute bottom-4 md:-bottom-5' style={{ fontFamily: 'Karla', letterSpacing: '-1px', lineHeight: '1.3' }}>
              We also bake cookies for your special occasion, gluten free option available!
            </h3>
            <button className="absolute -bottom-15 md:ml-0 ml-4 md:-bottom-26 overflow-hidden bg-[#d3a0aa80] border-2 border-[#D3A0AA] text-white py-2 px-6 text-xl rounded-lg cursor-pointer before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:bg-[#D3A0AA] before:transition-all before:duration-500 before:z-0 hover:before:w-full mt-10">
              <Link to="/shop">
                <span className="relative z-10">add us to your cart</span>
              </Link>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Page5;
