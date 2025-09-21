"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="max-w-3xl bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold text-green-600 mb-4">Contact Us</h1>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Your Name" className="border p-2 rounded-lg" />
          <input type="email" placeholder="Your Email" className="border p-2 rounded-lg" />
          <textarea placeholder="Your Message" rows={4} className="border p-2 rounded-lg"></textarea>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
