import React from 'react'
import Page2 from "../pages/Page2";
import Page3 from "../pages/Page3";
import Page4 from "../pages/Page4";
import Page5 from "../pages/Page5";
import ShopNow from "../components/ShopNow";
import LandingPage from "../pages/LandingPage";
import LastPage from './LastPage';
import UpperDeco from '@/components/UpperDeco';
import Navbar from '@/components/Navbar';


function Home() {
  return (
    <div>
         <UpperDeco />
        <Navbar />
        <LandingPage />
        <Page2 />
        <Page3 />
        <Page4 />
        <Page5 />
      <ShopNow />
       <LastPage/>
    </div>
  )
}

export default Home