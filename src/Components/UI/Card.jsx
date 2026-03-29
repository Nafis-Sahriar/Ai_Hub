import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({model, cart, setCart, setSelectedModel}) => {
    const [isSubscribed, setSubscribed] = useState(false);

    // 1. Pass the event (e) into your function
    const handleSubscribed = (e) => {
        // 2. Prevent the default page refresh
        e.preventDefault();
        e.stopPropagation();

        setSubscribed(true);

        const isFound = cart.find(prod => prod.title === model.title);

        if(!isFound) {
            setCart([...cart, model]);
            toast.success(`${model.title} Added To Cart!`, {autoClose:1000});
        } else {
            toast.warning(`${model.title} Already Exists in Cart. Can't Add Again.`, {autoClose:1000});
        }
    };

    return (
        <div className="card w-full bg-white shadow-2xl rounded-[2.5rem] overflow-hidden group">
            <figure className="bg-[#e5e7eb] h-52 relative flex items-center justify-center">
              <div className="badge absolute top-5 right-5 gap-1 text-xs font-bold py-3 px-3 text-white border-none rounded-2xl bg-[#ff0000]">
                  {model.status}
              </div>
              <div className="w-36 h-36 rounded-[2.5rem] flex items-center justify-center">
                <img className="transition-transform duration-300 group-hover:scale-110" src={model.image} alt="" />
              </div>
            </figure>

            <div className="card-body p-8">
              <h2 className="card-title text-3xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                {model.title}
              </h2>
              <p className="text-gray-400 mt-2 text-[15px] leading-relaxed">
                {model.description}
              </p>
            
              <div className="mt-4 text-4xl font-bold text-gray-900">
                ${model.price}
                <span className="text-lg font-normal text-gray-400">
                  /month
                </span>
              </div>
            
              <div className="card-actions mt-6">
              
              <button
                  type="button" 
                  onClick={handleSubscribed}
                  disabled={isSubscribed}
                  className={`btn w-full text-lg rounded-2xl text-white border-none transition-all shadow-lg
                    ${isSubscribed 
                      ? "bg-gray-400 cursor-not-allowed opacity-60" 
                      : "bg-[#e50000] hover:bg-green-600 active:scale-[0.98]"
                    }`}
              >
                  {isSubscribed ? "Subscribed" : "Subscribe Now"}
              </button>
              <button type="button" onClick={()=>setSelectedModel(model)} className={`btn bg-orange-500 hover:bg-red-600 w-full text-lg rounded-2xl text-white border-none transition-all shadow-lg `}>More Info
                  
              </button>

              </div>
            </div>
          </div>
    );
};

export default Card;