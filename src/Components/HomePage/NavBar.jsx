import React from "react";
import aiHubLogo from "../../assets/logo.png"
import { MdOutlineShoppingCart } from "react-icons/md";
import { MdMenuOpen } from "react-icons/md";

const NavBar = ({setActiveTab}) => {
  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-60">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost   lg:hidden text-2xl text-orange-600">
               <MdMenuOpen />
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-white rounded-box z-50 mt-3 w-25 p-2 shadow"
          >
             <li>
            <button onClick={()=>setActiveTab("models")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Home</button>
          </li>

          <li>
            <button onClick={()=>setActiveTab("about")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">About</button>
          </li>
         
          <li>
            <button onClick={()=>setActiveTab("services")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Services</button>
          </li>
          <li>
            <button onClick={()=>setActiveTab("contact")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Contact</button>
          </li>
          </ul>
        </div>

        <a onClick={()=>setActiveTab("models")} className="flex btn items-center gap-2 font-bold text-xl"> <img className="w-12.5" src={aiHubLogo} alt="" /> Ai Hub</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <button onClick={()=>setActiveTab("models")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Home</button>
          </li>

          <li>
            <button onClick={()=>setActiveTab("about")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">About</button>
          </li>
         
          <li>
            <button onClick={()=>setActiveTab("services")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Services</button>
          </li>
          <li>
            <button onClick={()=>setActiveTab("contact")} className="btn hover:bg-red-500 hover:text-white font-semibold btn-ghost">Contact</button>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-4">
        <button onClick={()=>setActiveTab("cart")} className="text-orange-600 btn rounded-full"> <MdOutlineShoppingCart /></button>
        <button onClick={()=>setActiveTab("getstarted")} className="btn bg-red-600 hover:bg-red-500 transition-all px-5 py-3 rounded-2xl font-semibold text-lg shadow-xl shadow-red-500/30 flex items-center gap-3 group text-white">Get Started</button>
      </div>
    </div>
  );
};

export default NavBar;
