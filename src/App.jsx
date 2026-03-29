import { Suspense, useState } from "react";
import Banner from "./Components/HomePage/Banner"
import Footer from "./Components/HomePage/Footer"
import Models from "./Components/HomePage/Models";
import NavBar from "./Components/HomePage/NavBar"
import Cart from "./Components/HomePage/Cart";
import { FaOpencart } from "react-icons/fa";
import About from "./Components/HomePage/About";
import Services from "./Components/HomePage/Services";
import Contact from "./Components/HomePage/Contact";
import Getstarted from "./Components/HomePage/Getstarted";

// API Call Function

const getModels = async ()=>{
  const res = await fetch("/models.json");

  return res.json();
}

const modelsPromise = getModels(); // ekhane model er promise ta pelam.

function App() 
{
 

  const [activeTab, setActiveTab] =useState("models");

  const [cart, setCart] = useState([]);

  console.log(cart)
 
  return (
    <>
     
     <NavBar setActiveTab={setActiveTab}></NavBar>


     {
      activeTab==="models" && <Banner setActiveTab={setActiveTab}></Banner>
     }

     {
      activeTab==="getstarted" && <Getstarted setActiveTab={setActiveTab}></Getstarted>
     }

     

    
      <div className="tabs tabs-box justify-center mt-10 bg-white sticky top-20 z-50 gap-5">

        <input onClick={()=>setActiveTab("models")} type="radio" name="my_tabs_1" className="tab rounded-full w-40 font-semibold bg-red-100" aria-label="Models" defaultChecked/>
        <label className="tab rounded-full w-40 font-semibold bg-red-100 flex items-center gap-2"><input onClick={() => setActiveTab("cart")} type="radio" name="my_tabs_1" className="hidden"/>

        
          Cart {cart.length}<FaOpencart />


       </label>
        
      </div>

      {
        activeTab==="models" &&
        
        <Suspense fallback={<div className="flex flex-col items-center justify-center"><p className="font-bold text-green-500">Please Wait while Loading!</p><span className="loading loading-ring loading-xl"></span></div>}>
               <Models modelsPromise={modelsPromise} cart={cart} setCart = {setCart}></Models>
        </Suspense> 
      }

      {
        activeTab==="cart" && <Cart cart={cart} setCart={setCart}></Cart>
      }

      {
        activeTab==="about" && <About></About>
      }

      {
        activeTab==="services" && <Services setActiveTab={setActiveTab}></Services>
      }

      {
        activeTab==="contact" && <Contact></Contact>
      }






     {/* <Cart></Cart> */}

     {/* <Suspense fallback={<div className="flex flex-col items-center justify-center"><p className="font-bold text-red-500">Please Wait while Loading!</p><span className="loading loading-ring loading-xl"></span></div>}>
           <Models modelsPromise={modelsPromise}></Models>
      </Suspense>

      */}

     
     
    <Footer></Footer>

    </>
  )
}

export default App
