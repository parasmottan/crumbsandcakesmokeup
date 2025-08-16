import Navbar from '@/components/Navbar'
import UpperDeco from '@/components/UpperDeco'
import React from 'react'

function Shop() {
  return (
    <div className='md:w-full md:h-[100dvh] h-[100dvh] w-full flex flex-col items-center justify-center' >
      <UpperDeco />
      <Navbar />
      <img src="search.gif" className='w-15 rounded-full overflow-hidden ' alt="" />
      <h1 style={{ fontFamily: "WhiteMilk", letterSpacing: "-4px" }} className='uppercase text-xl md:text-5xl text-[#D3A0AA]'>Out of stock ! stay tuned</h1>

    </div>
  )
}

export default Shop