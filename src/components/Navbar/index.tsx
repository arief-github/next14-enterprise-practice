"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";
import { HomeIcon, PostIcon, SettingsIcon, UserIcon } from '@/icons'
import { useRouter } from "next/navigation";

const Navbar: React.FC = () => {
    const router = useRouter();
    const { currentPath } = useAppContext()

    const navItems = [
        { name: 'Home', path: '/', icon: <HomeIcon/> },
        { name: 'Posts (Catch-All)', path: '/posts', icon: <PostIcon/> },
        { name: 'Users (Optional Catch-All)', path: '/users', icon: <UserIcon/> },
        { name: 'Dashboard Profile (Grouping)', path: '/dashboard/settings/profile', icon: <SettingsIcon/> },
    ]

    return (
        <nav className="bg-gradient-to-r from-indigo-600 to-purple-700 p-4 shadow-lg rounded-b-xl">
            <div className="container mx-auto flex flex-wrap justify-between items-center">
                <h1 className="text-3xl font-extrabold text-white tracking-wide">
                    Next Routes
                </h1>
                <div className="flex flex-wrap space-x-4 mt-4 md:mt-0">
                    {navItems.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => router.push(item.path)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ease-in-out ${currentPath.startsWith(item.path) && item.path !== '/' ? 'bg-white text-indigo-700 shadow-md' : (currentPath === '/' && item.path === '/') ? 'bg-white text-indigo-700 shadow-md' : 'text-white hover:bg-indigo-500 hover:bg-opacity-70'} font-medium text-lg`}
                        >
                            { item.icon }
                            <span>{ item.name }</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar