"use client"

import { createContext, useContext, useEffect } from 'react'
import { AppContextType } from '@/types/type'
import { usePathname } from 'next/navigation'
import { useState, ReactNode } from 'react';

export const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()
  const [currentPath, setCurrentPath] = useState(pathname)
  const [previousPath, setPreviousPath] = useState<string | null>(null)

  useEffect(() => {
    setPreviousPath(currentPath)
    setCurrentPath(pathname)
  }, [pathname])

  const value: AppContextType = {
    currentPath,
    previousPath,
    setCurrentPath, // Optional override
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
    const context = useContext(AppContext);

    if(!context) {
        throw new Error('useAppContext must be used within an AppProvider')
    }

    return context
}
