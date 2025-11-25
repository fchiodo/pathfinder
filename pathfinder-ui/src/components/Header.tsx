'use client'

import React, { useEffect, useState } from 'react'
import { useSidebar } from '@/context'

export function Header() {
  const [isDark, setIsDark] = useState(true)
  const { toggleSidebar } = useSidebar()

  useEffect(() => {
    const html = document.documentElement
    const initialIsDark = html.classList.contains('dark')
    setIsDark(initialIsDark)
  }, [])

  const toggleDarkMode = () => {
    const html = document.documentElement
    const newIsDark = !isDark

    if (newIsDark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }

    setIsDark(newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  return (
    <header className={`flex items-center justify-between whitespace-nowrap border-b border-solid px-10 py-3 flex-none ${
      isDark
        ? 'border-[#1c2a38] bg-background-dark'
        : 'border-[#e0e0e0] bg-surface-light'
    }`}>
      <div className={`flex items-center gap-4 ${isDark ? 'text-white' : 'text-text-primary-light'}`}>
        <button
          onClick={toggleSidebar}
          className={`flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 transition-colors ${
            isDark
              ? 'hover:bg-[#1c2a38] text-text-primary'
              : 'hover:bg-[#e0e0e0] text-text-primary-light border border-[#d0d0d0]'
          }`}
          title="Toggle sidebar"
        >
          <span className="material-symbols-outlined text-xl">menu</span>
        </button>
        <div className="size-5 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
        <h2 className={`text-lg font-bold leading-tight tracking-[-0.015em] ${isDark ? 'text-white' : 'text-text-primary-light'}`}>
          Pathfinder – Brand AI Gateway
        </h2>
        <span className={`inline-block rounded-md px-2 py-1 text-xs font-medium border border-secondary/20 ${
          isDark
            ? 'bg-background-dark text-secondary'
            : 'bg-background-light text-secondary border-secondary/40'
        }`}>
          VF Internal
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleDarkMode}
          className={`flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 transition-colors ${
            isDark
              ? 'bg-[#1c2a38] hover:bg-[#273a32] text-text-primary'
              : 'bg-background-light hover:bg-[#e0e0e0] text-text-primary-light border border-[#d0d0d0]'
          }`}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="material-symbols-outlined text-xl">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
        <button className={`flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 transition-colors ${
          isDark
            ? 'bg-[#1c2a38] hover:bg-[#273a32] text-text-primary'
            : 'bg-background-light hover:bg-[#e0e0e0] text-text-primary-light border border-[#d0d0d0]'
        }`}>
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
        <button className={`flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 transition-colors ${
          isDark
            ? 'bg-[#1c2a38] hover:bg-[#273a32] text-text-primary'
            : 'bg-background-light hover:bg-[#e0e0e0] text-text-primary-light border border-[#d0d0d0]'
        }`}>
          <span className="material-symbols-outlined text-xl">help</span>
        </button>
      </div>
    </header>
  )
}
