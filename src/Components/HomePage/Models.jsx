import React, { use, useState } from "react";
import Card from "../UI/Card";
import Modal from "./Modal";

const Models = ({modelsPromise , cart, setCart}) => {
  // console.log(modelsPromise); // promise ta perfectly esheche. ebar use korte hobe.

  const models = use(modelsPromise);

  const [selectedModel, setSelectedModel] =useState(null);

  //  console.log(models);  //got the data perfectly here

  console.log(selectedModel);

  return (
    <div className="py-20">
      <div>
        <h1 className="bg-linear-to-r from-red-500 via-orange-00 to-amber-400 bg-clip-text text-transparent text-5xl font-bold text-center">
          Choose Your AI Model
        </h1>
        <p className="text-gray-800 font-semibold text-center p-5">
          One subscription gives you access to all frontier AI models
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 w-[90%] mx-auto gap-10">

        {models.map((model) => (

            <Card key={model.id} model={model} cart={cart} setCart={setCart} setSelectedModel={setSelectedModel} ></Card>
          
        ))}
      </div>

      {
         selectedModel && <Modal selectedModel={selectedModel} setSelectedModel={setSelectedModel} cart={cart}  setCart={setCart}></Modal> 
      }
      
    </div>
  );
};

export default Models;
