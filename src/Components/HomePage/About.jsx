import React from "react";
import nafis from "../../assets/nafis.jpg"

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      {/* Container */}
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center bg-linear-to-r from-red-500 via-orange-00 to-amber-400 bg-clip-text text-transparent">
          About Us
        </h1>

        {/* Intro */}
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
          We build modern web applications that help people explore AI tools,
          improve productivity, and learn new technologies easily.
        </p>

        {/* Section: Mission */}
        <div className="bg-white shadow-md rounded-2xl p-6 mb-6">
          <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
            Our Mission
          </h2>
          <p className="text-gray-600">
            Our mission is to make AI tools accessible to everyone. We simplify
            complex technologies into easy-to-use platforms so anyone can benefit.
          </p>
        </div>

        {/* Section: What We Do */}
        <div className="bg-white shadow-md rounded-2xl p-6 mb-6">
          <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
            What We Do
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Curate top AI tools</li>
            <li>Provide detailed insights</li>
            <li>Help users choose the best tools</li>
          </ul>
        </div>

        {/* Section: Team */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
            Our Team
          </h2>

          <div className="gap-6">

            {/* Member */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-3"> <img className="rounded-full" src={nafis} alt="" /></div>
              <h3 className="font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Nafis Sahriar Redwan</h3>
              <p className="text-sm text-gray-500">Frontend Developer</p>
            </div>

            

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;