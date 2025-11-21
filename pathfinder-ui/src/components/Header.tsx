'use client'

import React, { useEffect, useState } from 'react'

export function Header() {
  const [isDark, setIsDark] = useState(true)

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
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#1c2a38] px-10 py-3 flex-none">
      <div className="flex items-center gap-4 text-white">
        <div className="size-5 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
          Pathfinder – Brand AI Gateway
        </h2>
        <span className="inline-block rounded-md bg-background-dark px-2 py-1 text-xs font-medium text-secondary border border-secondary/20">
          VF Internal
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleDarkMode}
          className="flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 bg-[#1c2a38] hover:bg-[#273a32] text-text-primary transition-colors"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="material-symbols-outlined text-xl">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
        <button className="flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 bg-[#1c2a38] hover:bg-[#273a32] text-text-primary transition-colors">
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
        <button className="flex cursor-pointer items-center justify-center rounded-DEFAULT size-10 bg-[#1c2a38] hover:bg-[#273a32] text-text-primary transition-colors">
          <span className="material-symbols-outlined text-xl">help</span>
        </button>
      </div>
    </header>
  )
}
