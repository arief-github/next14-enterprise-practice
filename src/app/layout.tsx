"use client"; // This is crucial for client-side context and state

import './globals.css'

import React from 'react';
import Navbar from '@/components/Navbar'; // Assuming this path is correct
import { AppProvider } from '@/context/AppContext'

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        {/* AppContext.Provider wraps everything that needs access to the context */}
        <AppProvider>
          <div className="min-h-screen bg-gray-50 font-sans text-gray-900 antialiased flex flex-col">
            <Navbar /> {/* Navbar is now a child of AppContext.Provider */}
            <main className="flex-grow container mx-auto p-4 md:p-8">
              {children} {/* This is where your page.tsx content will be rendered */}
            </main>
            <footer className="bg-gray-800 text-white text-center p-4 mt-8 rounded-t-xl shadow-inner">
              <p>&copy; 2025 NextRoutes Demo. All rights reserved.</p>
            </footer>
          </div>
        </AppProvider>
      </body>
    </html>
  );
};

export default RootLayout;
