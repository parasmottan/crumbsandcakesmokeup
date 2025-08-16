import "./App.css";
import LastPage from "./pages/LastPage";
import UpperDeco from "./components/UpperDeco";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Routes, Route } from 'react-router-dom';
import Shop from "./pages/Shop";


function App() {
  return (
    <div
      className="md:w-full selection:bg-[#D3A0AA] selection:text-[#F6C1C7] relative md:bg-contain bg-repeat  bg-contain  md:bg-repeat bg-[#F9F5ED]"
      style={{ backgroundImage: "url(bgelements.png)" }}
    >
      <div className="relative z-10 p-10">
     
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop/>} />
        </Routes>
       
      </div>

      <div
        className="h-full absolute inset-0 z-1 pointer-events-none w-full mix-blend-overlay opacity-55"
        style={{ backgroundImage: "url(grain-loose.jpg)" }}
      ></div>
    </div>
  );
}

export default App;
