import Page4Ele from '@/components/Page4Ele'
// import Page4Left from '@/components/Page4Left'
import React,{useEffect, useRef} from 'react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Page4() {
  const boxRef = useRef(null);
  const boxRef2 = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      boxRef.current,
      { x: "-520px" }, // initial state
      {
        x: "0px",
        duration: 5,
        scrollTrigger: {
          trigger: boxRef.current, 
          start: "70% 120%",        
          end: "150% 20%",          

          scrub: true,             
          // markers: true,           
        },
      }
   );
     
    gsap.fromTo(
      boxRef2.current,
      { x: "520px" }, // initial state
      {
        x: "0px",
        duration: 5,
        scrollTrigger: {
          trigger: boxRef.current, 
          start: "70% 120%",        
          end: "150% 20%",          

          scrub: true,             
          // markers: true,           
        },
      }
   );
    
  }, []);






  return (
    <div className='w-[100vw] h-[100vh] relative'>
      <div className='w-full overflow-hidden mt-75 md:-mt-10 z-0'>

      <img style={{transition: '0.2s linear'}} src="bestsellerpng.png" alt="" className='absolute opacity-30 md:top-0 top-90 left-0 translate-x-100 md:h-[100%] md:w-[100%] w-[100%] h-[25%] object-cover z-0' ref={boxRef} />
            <img style={{transition: '0.2s linear'}} src="bestsellerpng.png" alt="" className='absolute opacity-30 md:top-40 top-100 left-0 translate-x-100 md:h-[100%] md:w-[100%] w-[100%] h-[25%] object-cover z-0' ref={boxRef2}/>
      </div>

    
      <Page4Ele/>
    </div>
  )
}

export default Page4