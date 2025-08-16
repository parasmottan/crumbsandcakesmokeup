import React from 'react'

function Page3() {
  return (
    <div className='w-[100vw] h-[100vh] flex items-center justify-center relative md:mt-0 mt-55 left-[-50px] '>
      <div className='w-full md:h-[65%] h-[160%] bg-[#ffe2e6cb] z-0 flex md:flex-row flex-col justify-center items-center px-8'>
        <div className='md:w-[25%] h-full flex flex-col items-center justify-center gap-3 md:gap-13'>
          <div style={{ backgroundImage: 'url(aboutproduct1.png)', transition: '0.2s linear' }} className='md:w-[50%] md:h-[40%] w-[50vw] h-[23vh] bg-cover bg-center hover:rotate-6 active:rotate-6' />
          <p style={{fontFamily: "Karla"}} className= 'text-start md:pl-12 md:text-xl md:ml-0 ml-5 text-lg md:leading-auto leading-5.5 text-[#8F6C50]'>We bake with organic, all natural ingredients that do not contain <br /> any animal products or <br /> byproducts, ever.</p>
        </div>
        <div className='md:w-[25%] h-full flex flex-col items-center justify-center gap-3 md:gap-13'>
          <div style={{ backgroundImage: 'url(aboutproduct4.png)', transition: '0.2s linear' }} className='md:w-[50%] md:h-[40%] w-[50vw] h-[23vh] bg-cover bg-center hover:rotate-6 active:rotate-6' />
          <p style={{fontFamily: "Karla"}} className= 'text-start md:pl-12 md:text-xl md:ml-0 ml-5 text-lg md:leading-7 leading-5.5 text-[#8F6C50]'>We hand-make all our recipes and  rustically finish each item to-order before carefully packing.</p>
        </div>
        <div className='md:w-[25%] h-full flex flex-col items-center justify-center gap-3 md:gap-13'>
          <div style={{ backgroundImage: 'url(aboutproduct3.png)', transition: '0.2s linear' }} className='md:w-[70%] md:h-[40%] w-[50vw] h-[20vh] bg-cover bg-center hover:rotate-6 active:rotate-6' />
          <p style={{fontFamily: "Karla"}} className= 'text-start md:pl-12 md:text-xl md:ml-0 ml-5 text-lg md:leading-7 leading-5.5 text-[#8F6C50]'>We source our ingredients as  locally as possible to highlight the freshest organic products we can find.</p>
        </div>
        <div className='md:w-[25%] h-full flex flex-col items-center justify-center gap-3 md:gap-13'>
          <div style={{ backgroundImage: 'url(aboutproduct2.png)', transition: '0.2s linear' }} className='md:w-[70%] md:h-[40%] w-[50vw] h-[20vh] bg-cover bg-center hover:rotate-6 active:rotate-6' />
          <p style={{fontFamily: "Karla"}} className= 'text-start md:pl-12 md:text-xl md:ml-0 ml-5 text-lg md:leading-7 leading-5.5 text-[#8F6C50]'>We offer full transparency of what<br /> we make and how we make it to <br /> build trusting relationships with those we serve.</p>
      </div>
      </div>
    </div>
  )
}

export default Page3