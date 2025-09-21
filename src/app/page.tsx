"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">Welcome to My Website</h1>
      <img
        src="https://via.placeholder.com/400x200"
        alt="Home Image"
        className="rounded-lg shadow-md mb-6"
      />
      <p className="text-lg text-gray-700 max-w-xl">
        This is the Home Page built with Next.js 15, TypeScript, and Tailwind CSS.
      </p>
      <div className="mt-6 flex gap-4">
        <a href="/about" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          About
        </a>
        <a href="/contact" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Contact
        </a>
      </div>
    </div>
  );
};

export default Home;
