import React from "react";
import { FaRobot, FaSearch, FaChartLine, FaShieldAlt } from "react-icons/fa";

const Services = ({setActiveTab}) => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      {/* Container */}
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center bg-linear-to-r from-red-500 via-orange-00 to-amber-400 bg-clip-text text-transparent">
          Our Services
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
          We provide powerful AI-driven solutions to help you explore tools,
          boost productivity, and make smarter decisions.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaRobot className="text-4xl mx-auto mb-4 text-blue-500" />
            <h2 className="text-xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">AI Tool Discovery</h2>
            <p className="text-gray-600 text-sm">
              Find the best AI tools tailored to your needs quickly and easily.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaSearch className="text-4xl mx-auto mb-4 text-green-500" />
            <h2 className="text-xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Smart Search</h2>
            <p className="text-gray-600 text-sm">
              Advanced search system to filter and compare tools efficiently.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaChartLine className="text-4xl mx-auto mb-4 text-purple-500" />
            <h2 className="text-xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Analytics</h2>
            <p className="text-gray-600 text-sm">
              Get insights on tool performance and usage trends.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaShieldAlt className="text-4xl mx-auto mb-4 text-red-500" />
            <h2 className="text-xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Security</h2>
            <p className="text-gray-600 text-sm">
              We ensure safe and secure access to all recommended tools.
            </p>
          </div>

        </div>

        {/* Extra Section (Optional CTA) */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-3">
            Want to explore more?
          </h2>
          <p className="text-gray-600 mb-5">
            Browse our collection of AI tools and find what fits you best.
          </p>

          <button onClick={()=>setActiveTab("models")} className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition">
            Explore Tools
          </button>
        </div>

      </div>
    </div>
  );
};

export default Services;