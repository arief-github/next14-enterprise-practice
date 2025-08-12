"use client"; // This is also crucial for client-side components

import React from "react";
import { useRouter } from "next/navigation";

const HomePage: React.FC = () => {
  const router = useRouter()

  return (
    <div className="text-center py-20 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-5xl font-extrabold text-indigo-700 mb-6 animate-fade-in-down">
        Welcome to Next.js Routes Demo!
      </h2>
      <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8 animate-fade-in-up">
        Explore different routing patterns: Catch-All, Optional Catch-All, and Grouping Routes.
        Navigate using the links above to see them in action.
      </p>
      <div className="flex justify-center space-x-6">
        <button
          className="px-8 py-4 bg-indigo-600 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition duration-300 ease-in-out"
          onClick={() => router.push('/posts')}
        >
          View Posts
        </button>
        <button
          className="px-8 py-4 bg-purple-600 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-purple-700 transform hover:scale-105 transition duration-300 ease-in-out"
          onClick={() => router.push('/users')}
        >
          View Users
        </button>
      </div>
    </div>
  );
}

export default HomePage;
