import React,{ useEffect, useRef, useState } from 'react'
import { GiBeachBag } from "react-icons/gi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from 'react-router-dom';



gsap.registerPlugin(ScrollTrigger);


function Navbar() {
const boxRef = useRef(null);
  const navRef = useRef(null);
  const [logo, setLogo] = useState("0vw");
  const [shop, setShop] = useState("block");


const handleShopClick = () => {
  if (logo === "0vw") { 
    // Only run if logo is in center
    setLogo("-35vw");
    setShop("none");
  }
};

const handleLogoClick = () => {
  if (logo === "-35vw") {
    // Only run if logo is on left
    setLogo("0vw");
    setShop("block");
  }
};


 



useEffect(() => {
  if (window.innerWidth >= 768) { // md breakpoint
    gsap.fromTo(
      boxRef.current,
      { scale: 1, opacity: 1, marginBottom: '0px' },
      {
        scale: 0.8,
        marginBottom: '40px',
        opacity: 1,
        duration: 7,
        scrollTrigger: {
          trigger: boxRef.current, 
          start: "120% 30%",        
          end: "150% 20%",          
          scrub: true,             
          // markers: true,           
        },
      }
    );

    gsap.fromTo(
      navRef.current,
      { top: "6px", height: "80px" },
      {
        top: '-55px',
        height: '8vw',
        duration: 7,
        scrollTrigger: {
          trigger: boxRef.current, 
          start: "120% 30%",        
          end: "150% 20%",          
          scrub: true,             
          // markers: true,           
        },
      }
    );
  }
}, []);




  return (
    <div ref={navRef} className='w-full  md:top-7 h-20 z-10  md:h-20 flex justify-between items-center px-4 left-0 pl-15 md:pb-0 top-0 md:border-none border md:pt-22 fixed bg-[#FAF7F0] '>

     <Link to={"/shop"}>
  <h1 
    style={{ fontFamily: 'WhiteMilk', letterSpacing: '-4px' }} 
    className='text-[2.8vw] text-[#D3A0AA] hidden md:block' 
    onClick={handleShopClick}
  >
    SHOP
  </h1>
</Link>

<Link to={"/"}>
  <img 
    src="cakeandcrumbs.png" 
    alt="" 
    onClick={handleLogoClick} 
    className='md:w-[12vw] md:h-[12vw] mt-15 w-[100vw] h-[45vw] -ml-17  md:mt-15 md:ml-13 ' 
    ref={boxRef} 
    loading='lazy' 
    style={{ transform: `translateX(${logo})`, transition: "0.3s linear" }}
  />
</Link>

      <div className='flex justify-between items-center w-fit md:mt-0   md:gap-0 gap-4 md:mr-20 md:w-[10vw] '>

        <Link to={"/shop"}>
        
        <span style={{fontFamily: 'Karla'}} className=' text-[1vw] text-[#D3A0AA] md:block hidden   cursor-pointer'>Shop</span>
        </Link>
        <svg className='mt-2 mr-1 md:hidden block text-[#D3A0AA] w-[14vw]' width="100%" height="100%" viewBox="0 0 47 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.38815 10.3553C9.42255 9.67703 16.5519 9.61087 23.61 10.1583C30.7041 10.6904 37.8564 9.48935 44.7772 11.1755C45.1489 11.2801 45.4654 11.461 45.6841 11.694C45.9028 11.9269 46.0132 12.2006 46.0003 12.4782C45.9873 12.7559 45.8518 13.0241 45.6119 13.2468C45.372 13.4695 45.0393 13.6359 44.6585 13.7237C37.5984 15.1008 30.5704 13.5841 23.4424 13.8006C16.3475 14.0346 9.23825 13.6521 2.28076 12.6622C1.90505 12.5949 1.57358 12.4411 1.34098 12.226C1.10837 12.0109 0.988388 11.7475 1.00089 11.479C1.01338 11.2104 1.15761 10.9529 1.40973 10.7487C1.66185 10.5444 2.00696 10.4057 2.38815 10.3553V10.3553Z" fill="currentColor"></path>
                  <path d="M2.38815 0.889118C9.42255 0.210887 16.5519 0.144733 23.61 0.692202C30.7041 1.22426 37.8564 0.0232119 44.7772 1.70938C45.1489 1.81394 45.4654 1.99489 45.6841 2.22781C45.9028 2.46073 46.0132 2.73445 46.0003 3.0121C45.9873 3.28974 45.8518 3.55797 45.6119 3.78066C45.372 4.00334 45.0393 4.16978 44.6585 4.25755C37.5984 5.63465 30.5704 4.118 23.4424 4.33447C16.3475 4.56844 9.23825 4.18599 2.28076 3.19604C1.90505 3.12876 1.57358 2.97491 1.34098 2.75986C1.10837 2.54481 0.988388 2.28135 1.00089 2.01283C1.01338 1.74431 1.15761 1.48675 1.40973 1.28251C1.66185 1.07827 2.00696 0.939514 2.38815 0.889118V0.889118Z" fill="currentColor"></path>
                  <path d="M1.38815 20.0469C8.42255 19.3687 15.5519 19.3025 22.61 19.85C29.7041 20.382 36.8564 19.181 43.7772 20.8672C44.1489 20.9717 44.4654 21.1527 44.6841 21.3856C44.9028 21.6185 45.0132 21.8922 45.0003 22.1699C44.9873 22.4475 44.8518 22.7157 44.6119 22.9384C44.372 23.1611 44.0393 23.3276 43.6585 23.4153C36.5984 24.7924 29.5704 23.2758 22.4424 23.4922C15.3475 23.7262 8.23825 23.3438 1.28076 22.3538C0.905051 22.2865 0.573584 22.1327 0.340976 21.9176C0.108368 21.7026 -0.0116116 21.4391 0.000886395 21.1706C0.0133844 20.9021 0.157606 20.6445 0.409729 20.4403C0.661853 20.236 1.00696 20.0973 1.38815 20.0469V20.0469Z" fill="currentColor"></path>
                </svg>

        <GiBeachBag className='md:text-[2vw] text-[10vw] text-[#D3A0AA] cursor-pointer'/>

      </div>
    </div>
  )
}

export default Navbar