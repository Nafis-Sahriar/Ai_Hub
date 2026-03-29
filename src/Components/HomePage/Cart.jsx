import React from 'react';
import { FaArrowRightToBracket } from "react-icons/fa6";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { toast } from 'react-toastify';


const Cart = ({cart, setCart}) => {


const deleteFromCart = (product)=>{

    const newCart = cart.filter(toDelete => toDelete.title!=product.title);
    setCart(newCart);
    toast.error(`${product.title} Removed From Cart!` , {autoClose:500})



}

  if(cart.length!=0)
  {

  
    const totalPrice = cart.reduce((sum, item) => sum+item.price, 0.00)

    const proceedToCheckout = ()=>{

    cart = [];
    setCart(cart);
    toast.success("Payment Successful" , {autoClose:500});
   
    }


     return (
       <>

         <div className='max-w-225 p-5 mx-auto flex justify-between'>
            <h1 className='font-bold text-3xl '>Your Cart</h1>
            <h2 className='font-semibold text-2xl'>Total Product : {cart.length}</h2>
         </div>

        <div className='flex flex-col items-center justify-center space-y-10'>

            

        {
           cart.map(product=> 
    

    <div 
  key={product.id} 
  className="relative group flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl p-4 sm:p-6 bg-[#f3f4f6]/50 border border-gray-200 rounded-3xl sm:rounded-[2.5rem] shadow-sm font-sans"
>
  
 
  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
  
    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl sm:rounded-3xl flex items-center justify-center shrink-0 shadow-md overflow-hidden p-2">
      <img 
        src={product.image} 
        alt={product.title} 
        className="w-full h-full object-contain"
      />
    </div>


    <div className="text-center sm:text-left max-w-xl">
      <h2 className="text-2xl sm:text-3xl font-bold text-black mb-1">{product.title}</h2>
    
      <p className="hidden sm:block text-gray-400 text-sm sm:text-base leading-relaxed">
        {product.description}
      </p>
    </div>
  </div>


  <div className="flex flex-row sm:flex-row items-center justify-between sm:justify-end w-full sm:w-auto mt-4 sm:mt-0 gap-6 border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-200/50">
    
    <div className="text-left sm:text-right">
      <div className="text-3xl sm:text-4xl font-bold text-black">${product.price}</div>
      <div className="text-gray-400 text-xs sm:text-sm font-medium">per month</div>
    </div>

    
    <button 
      onClick={() => deleteFromCart(product)} 
      className="absolute top-4 right-4 sm:static text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
      aria-label="Delete item"
    >
      <RiDeleteBin6Fill size={24} />
    </button>
  </div>

</div>

            )
        }
    
           
          
            
        </div>

        <div className='flex items-center justify-between max-w-200  p-6 bg-black text-white border border-gray-200 rounded-xl shadow-sm font-sans relative group mx-auto mt-20 mb-20'>

          <h1 className='font-bold text-3xl'>Total Price: </h1>
          <h1 className='font-bold text-2xl text-green-300'>${totalPrice}</h1>

        </div>

        <button onClick={proceedToCheckout} className='flex gap-10 items-center hover:bg-green-600 justify-between  p-5 bg-green-500 text-white border border-gray-200 rounded-xl shadow-sm font-sans relative group mx-auto  mb-10'>

          <h1 className='font-bold lg:text-2xl'>Proceed To Checkout </h1>
         <span className='text-2xl'> <FaArrowRightToBracket /></span>

        </button>

          
        
          


       
       
       
       


       </>
    );
  }

  else
  {
    return(
        <>
            <div className='max-h-[30vh] max-w-225 flex items-center justify-center mx-auto p-10'>
                <h1 className=' lg:text-2xl font-semibold text-red-700'>You have not Selected any Card, Cart is Empty.</h1>
            </div>
        </>
    )
  }
   


};

export default Cart;