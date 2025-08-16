import React from 'react'
import { CardSwipe } from "@/components/ui/card-swipe"


function Page2() {
 const images = [
    { src: "seasonal1.jpg", alt: "Image 1" },
    { src: "seasonal2.jpg", alt: "Image 2" },
    { src: "seasonal3.jpg", alt: "Image 3" },
  ]

  return (
    <div className="w-full h-[100vh] md:mt-0 mt-27 flex flex-col items-start justify-center ">
      <h1 style={{ fontFamily: 'WhiteMilk', letterSpacing: '-4px' }} className="md:text-5xl text-[#F6C2C7] text-5xl md:ml-0 -ml-3 -mt-65 text-start font-bold md:text-start md:mb-8 md:pl-14 uppercase">Festivals <br /> And Seasonal Hampers</h1>
      <CardSwipe images={images} autoplayDelay={2000} slideShadows={false} />
      <h3 style={{fontFamily: 'Karla'}} className='text-[#D3A0AA] font-bold md:text-lg md:pl-25 md:mb-0 -mt-5 md:-mt-10'>special hampers: get ready for our exclusive hampers! <br /> <span className='font-light'>from</span> </h3>
    </div>
  )
}

export default Page2