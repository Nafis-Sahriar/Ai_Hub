import React from "react";

const GetStarted = ({ setActiveTab }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">

      <div className="text-center max-w-2xl">

        {/* Heading */}
        <h1 className="bg-linear-to-r from-red-500 via-orange-00 to-amber-400 bg-clip-text text-transparent text-5xl font-bold text-center">
          Discover Powerful AI Tools
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Explore the best AI tools to boost your productivity, automate tasks,
          and build smarter projects.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">

          <button
            onClick={() => setActiveTab("models")}
            className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            Explore Tools
          </button>

      

        </div>

      </div>
    </div>
  );
};

export default GetStarted;