'use client'

import React, { useState } from 'react'

interface SearchBarProps {
  onSendMessage?: (message: string) => void
  disabled?: boolean
}

export function SearchBar({ onSendMessage, disabled = false }: SearchBarProps) {
  const [query, setQuery] = useState('')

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
        <div className="flex w-full items-center rounded-lg h-14 bg-background-dark border border-surface-dark focus-within:border-primary transition-colors">
          <div className="text-text-secondary flex items-center justify-center pl-4">
            <span className="material-symbols-outlined text-2xl">search</span>
          </div>
          <input
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-text-primary focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-text-secondary px-4 text-base font-normal leading-normal"
            type="text"
            placeholder="Ask VF AI anything… or choose a use case below."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={disabled}
          />
          <div className="flex items-center pr-2 gap-1">
            <button className="flex cursor-pointer items-center justify-center rounded-lg size-9 hover:bg-surface-dark text-text-secondary transition-colors hover:text-primary">
              <span className="material-symbols-outlined text-xl">mic</span>
            </button>
            <button className="flex cursor-pointer items-center justify-center rounded-lg size-9 hover:bg-surface-dark text-text-secondary transition-colors hover:text-primary">
              <span className="material-symbols-outlined text-xl">attach_file</span>
            </button>
          </div>
        </div>
      </label>
    </div>
  )
}
