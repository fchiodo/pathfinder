'use client'

import React, { useState, useEffect } from 'react'

interface SearchBarProps {
  onSendMessage?: (message: string) => void
  disabled?: boolean
}

export function SearchBar({ onSendMessage, disabled = false }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const html = document.documentElement
    const initialIsDark = html.classList.contains('dark')
    setIsDark(initialIsDark)

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'))
    })

    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const handleSend = () => {
    if (query.trim() && onSendMessage) {
      onSendMessage(query)
      setQuery('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="w-full px-2 py-3">
      <label className="flex flex-col w-full">
        <div className={`flex w-full items-center rounded-lg h-14 border focus-within:border-primary transition-colors ${
          isDark
            ? 'bg-background-dark border-surface-dark'
            : 'bg-background-light border-[#d0d0d0]'
        }`}>
          <div className={`flex items-center justify-center pl-4 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
            <span className="material-symbols-outlined text-2xl">search</span>
          </div>
          <input
            className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden focus:outline-0 focus:ring-0 border-none bg-transparent h-full px-4 text-base font-normal leading-normal ${
              isDark
                ? 'text-text-primary placeholder:text-text-secondary'
                : 'text-text-primary-light placeholder:text-text-secondary-light'
            }`}
            type="text"
            placeholder="Ask VF AI anything… or choose a use case below."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={disabled}
          />
          <div className="flex items-center pr-2 gap-1">
            <button className={`flex cursor-pointer items-center justify-center rounded-lg size-9 transition-colors hover:text-primary ${
              isDark
                ? 'text-text-secondary hover:bg-surface-dark'
                : 'text-text-secondary-light hover:bg-[#e0e0e0]'
            }`}>
              <span className="material-symbols-outlined text-xl">mic</span>
            </button>
            <button className={`flex cursor-pointer items-center justify-center rounded-lg size-9 transition-colors hover:text-primary ${
              isDark
                ? 'text-text-secondary hover:bg-surface-dark'
                : 'text-text-secondary-light hover:bg-[#e0e0e0]'
            }`}>
              <span className="material-symbols-outlined text-xl">attach_file</span>
            </button>
          </div>
        </div>
      </label>
    </div>
  )
}
