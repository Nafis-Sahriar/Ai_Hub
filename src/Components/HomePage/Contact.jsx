import React, { useState } from "react";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
import { toast } from "react-toastify";

const Contact = () => {


 

  // State to store form data
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);
toast.success("Message Sent");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
          Contact Us
        </h1>

        <p className="text-gray-600 text-center mb-10">
          Have questions or feedback? I'd love to hear from you.
        </p>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* LEFT: Contact Info */}
          <div className="space-y-6">

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Email</h2>
              <p className="text-gray-600">nafis.apid@gmail.com</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Phone</h2>
              <p className="text-gray-600">+880 161896 5833</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-2xl font-bold bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">Address</h2>
              <p className="text-gray-600">YKSG-1, DSC, Birulia , Savar, Dhaka-1216, Bangladesh</p>
            </div>

          </div>

          {/* RIGHT: Form */}
          <form 
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-md space-y-4"
          >

            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Message */}
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Button */}
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>

        {/* Social Icons */}
        <div className="mt-12 text-center">

          <h2 className="text-2xl font-bold mb-4 bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
            Connect With Me
          </h2>

          <div className="flex justify-center gap-6 text-3xl">

            <a href="https://www.facebook.com/nafis.sahriar.redwan"  target="_blank" rel="noopener noreferrer"> <FaFacebook className="cursor-pointer hover:scale-110 transition bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-blue-800" /></a>

           

            <a href="https://www.linkedin.com/in/nafis-sahriar-redwan/"  target="_blank" rel="noopener noreferrer"><FaLinkedin className="cursor-pointer hover:scale-110 transition bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-blue-500" /></a>

            

            <a href="https://www.instagram.com/sahriar_nafi/"  target="_blank" rel="noopener noreferrer"><FaInstagram className="cursor-pointer hover:scale-110 transition bg-linear-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-orange-600" /></a>
            

          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;