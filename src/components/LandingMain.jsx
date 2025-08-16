import React from 'react'
import DonutEle from './DonutEle'

function LandingMain() {
  return (
    <div className='w-full h-[80vh] mt-25 flex md:flex-row flex-col justify-between items-center'>
      <DonutEle />
      <div style={{ fontFamily: "'WhiteMilkbold', Arial, sans-serif" }} 
  className="w-[40%] h-[80%] flex flex-col justify-center items-center uppercase -pl-10">
        <h1 className='md:text-6xl text-[12vw] md:text-start text-start md:mt-0 mt-5 md:ml-0 ml-11 w-[100vw] md:leading-none leading-11 md:w-full md:whitespace-normal  text-[#D3A0AA]' style={{ letterSpacing: '-4px' }}>Baked fresh <br /> with love <br /> since 2022</h1>
        <div className='w-full flex justify-center items-center md:-mb-10 md:mt-20 md:gap-10 gap-3 mt-10 md:-ml-45 '>
          <img style={{transition: '0.3s linear'}} src="firstpagest.png" className='w-25 hover:-rotate-5 hover:opacity-70' alt="" />
          <img style={{transition: '0.3s linear'}} src="pagest.png" className='w-25 hover:-rotate-5 hover:opacity-70' alt="" />
           <img style={{transition: '0.3s linear'}} src="pagest2.png" className='w-25 hover:-rotate-5 hover:opacity-70' alt="" />
        </div>
      </div>
    </div>
  )
}

export default LandingMain