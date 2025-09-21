"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="max-w-3xl bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold text-purple-600 mb-4">About Us</h1>
        <p className="text-gray-700">
          We are passionate about building modern web apps using the latest technologies.
          Our mission is to make web development simple, clean, and professional.
        </p>
      </div>
    </div>
  );
};

export default About;
