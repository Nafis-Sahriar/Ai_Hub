import React from "react";
import { toast } from "react-toastify";

const Modal = ({ selectedModel, setSelectedModel ,setCart, cart }) => {


    const isAddedToCart = cart.some((item) => item.title === selectedModel.title);

    const handleAddToCart =()=>
    {
             const isFound = cart.find(prod => prod.title === selectedModel.title);

                    
            
                    if(!isFound) {
                       
                        setCart([...cart, selectedModel]);
                        toast.success(`${selectedModel.title} Added To Cart!`, {autoClose:1000});
                    } else {
                        toast.warning(`${selectedModel.title} Already Exists in Cart. Can't Add Again.`, {autoClose:1000});
                    }
    }

  return (
    <div onClick={() => setSelectedModel(null)} className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">

      <div onClick={(e) => e.stopPropagation()} className="bg-white p-8 rounded-2xl  max-h-[80vh] overflow-y-auto shadow-2xl">
        {/* Top Section */}

        <div className="flex items-center gap-4 mb-6">
          <img src={selectedModel.image} alt="" className="w-16 h-16 rounded-xl"/>

          <div>
            <h2 className="text-3xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">{selectedModel.title}</h2>

            <p className="text-sm text-gray-500">{selectedModel.category}</p>
          </div>

          {/* Status badge */}
          <span className="ml-auto text-xs font-bold bg-red-500 text-white px-3 py-1 rounded-full">
            {selectedModel.status}
          </span>
        </div>

        {/* Details */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          {selectedModel.details}
        </p>

        {/* Features */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Features</h3>

          <ul className="list-disc list-inside text-gray-600 space-y-1 flex gap-4">
            {selectedModel.features.map((feature, i) => (
              <button className="btn bg-orange-100 rounded-3xl text-orange-600" key={i}>{feature}</button>
            ))}
          </ul>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-2xl font-bold">
            ${selectedModel.price}
            <span className="text-sm text-gray-500 ml-1">/month</span>
          </div>

            <div className="flex gap-5">
                        <button
                            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                            onClick={() => setSelectedModel(null)}
                        >
                            Close
                        </button> 
                        <button
                            className={ isAddedToCart? "bg-green-600 text-white font-semibold px-5 py-2 rounded-lg transition" : "bg-orange-600 text-white font-semibold px-5 py-2 rounded-lg transition"}
                            onClick={handleAddToCart}
                        >
                           { isAddedToCart? "Added in Cart" : "Add To Cart"}
                        </button> 


            </div>
        
        </div>
      </div>
    </div>
  );
};

export default Modal;
