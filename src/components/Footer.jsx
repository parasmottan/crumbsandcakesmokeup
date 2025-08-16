import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='w-[100vw] -ml-10 md:h-[25vw] flex md:flex-row flex-col -mb-10 bg-[#d4aeb6] rounded-t-[10vw]  md:rounded-t-[3.5vw] overflow-hidden'>
      <div className='md:w-[60%] md:h-full  flex flex-col justify-evenly items-center md:ml-20 relative'>
        <h1 className='md:w-full md:text-7xl text-6xl md:mt-0 mt-9 md:ml-0 ml-5 font-bold text-[#4A4E69] text-start' style={{ fontFamily: 'WhiteMilk', letterSpacing: '-4px' }}>NEWS BITES</h1>
        <h3 style={{ fontFamily: "Karla", lineHeight: "1.2" }} className=' w-full text-[#4A4E69] text-[4.5vw] md:px-0 px-1 md:ml-0 ml-11 md:text-xl text-start font-bold'>Sign up to receive seasonal highlights & <br /> community insight</h3>
        <form action="" className='flex gap-5 w-[80%] md:mt-0 mt-10 md:w-full md:flex-row flex-col'>
          <input required="true" type="text" placeholder='Full Name' className='border-none outline-none rounded-lg py-3.5 text-start md:px-3 pl-3 text-xl bg-[#4A4E69] text-[#d4aeb6]' />
          <input required="true" type="text" placeholder='Email Address' className='border-none outline-none rounded-lg py-3.5 text-start md:px-3 pl-3 text-xl bg-[#4A4E69] text-[#d4aeb6]' />
          <input type="submit" value="Subscribe" className='cursor-pointer border-none outline-none rounded-lg py-3.5  md:px-7 md:w-auto w-[40%] text-center text-xl bg-[#9b8385] text-[#4A4E69] hover:bg-[#d1cbcd]'/>
        </form>
        <h4 style={{ fontFamily: "Karla", lineHeight: "1.2" }} className='w-full text-[#4A4E69] text-[4vw] md:mt-0 md:ml-0 mt-10 ml-22 md:text-lg font-bold'>96 ,Tara Estate, Abohar 152116, PB | sapnavalechaa@gmail.com</h4>
      </div>
      <div className='md:w-[40%] w-full h-full md:gap-0   flex flex-col justify-evenly md:items-center ml-12 md:ml-30 relative'>
        
        <div className='w-full flex md:flex-row flex-col md:items-center gap-2 text-start md:gap-20 justify-start pt-15 pb-9'>
          <h3 style={{fontFamily: "Karla"}} className='text-[#4A4E69] text-sm font-bold cursor-pointer'>Wholesale</h3>
          <h3 style={{fontFamily: "Karla"}} className='text-[#4A4E69] text-sm font-bold cursor-pointer'>Policies</h3>
        </div>
        <div className='w-full flex flex-col gap-4 -mb-30'>
          <div className='flex gap-3'>
            <Link to={"/shop"}>
              <h3 style={{ fontFamily: "WhiteMilk", letterSpacing: "-1px" }} className='uppercase text-[#4A4E69] text-3xl font-bold cursor-pointer'>shop</h3>
            
            </Link>  

<svg className='w-18 text-[#4A4E69]' xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90.369 29.081">
                        <g>
                          <path d="M3.943,11.356A74.587,74.587,0,0,1,25.836,17.9c7.326,3.171,13.727,7.669,21.591,9.937a41.468,41.468,0,0,0,24.334-1.282c7.651-2.828,13.684-9.187,18.322-15.527a1.311,1.311,0,0,0-1.846-1.84c-3.165,2.525-5.784,5.371-8.647,7.79-8.223,7.514-20.483,10.185-31.166,7.271-5.371-1.511-10.379-5.045-15.567-7.462-1.771-.845-3.525-1.7-5.356-2.529A58.812,58.812,0,0,0,4.14,9a1.184,1.184,0,0,0-.2,2.355Z" fill="currentColor"></path>
                          <path d="M27.9.257C22.136,4.025,15.018,5.482,8.427,7.392c-2.295.6-4.6,1.193-6.938,1.735a1.856,1.856,0,0,0-.3,3.55A68.293,68.293,0,0,1,14.13,18.758a65.3,65.3,0,0,1,10.745,8.714A1.33,1.33,0,0,0,27.025,26C22.437,16.577,11.575,12.991,2.584,9.227l-.305,3.55c2.361-.476,4.745-.935,7.111-1.5A61.082,61.082,0,0,0,23.311,6.463,21.478,21.478,0,0,0,29.52,1.98,1.184,1.184,0,0,0,27.9.262Z" fill="currentColor"></path>
                        </g>
                      </svg>
          </div>
          <a href="https://www.instagram.com/crumbs__and_cakes" target='_blank'>
          
          <div style={{fontFamily: "Karla"}} className='text-[#4A4E69] text-sm font-bold cursor-pointer whitespace-nowrap'>Follow us on instagram</div>
          </a>
        </div>

        <span style={{fontFamily: "Karla"}} className='text-[#4A4E69] text-[2vw] whitespace-nowrap pb-7 md:pb-4 md:text-[0.8vw] mt-40 md:mt-50 font-bold w-full'>&#169; Copyright 2025 Crumbs & Cakes | Designed & Developed by <a href="https://www.instagram.com/code_xcoder" target='_blank' className='underline'>Codexcoder</a></span>

      </div>
    </div>
  )
}

export default Footer