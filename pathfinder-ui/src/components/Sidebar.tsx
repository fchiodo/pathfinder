'use client'

import React from 'react'
import { useChat } from '@/hooks'
import { useSidebar } from '@/context'

export function Sidebar() {
  const { conversations, currentConversation, setCurrentConversation, deleteConversation } =
    useChat()
  const { isOpen } = useSidebar()

  const handleNewChat = () => {
    setCurrentConversation(null)
  }

  return (
    <aside className={`flex flex-col bg-background-dark border-r border-solid border-surface-dark transition-all duration-300 ease-in-out ${
      isOpen ? 'w-[280px] flex-none' : 'w-0 overflow-hidden'
    }`}>
      <div className="flex h-full flex-col justify-between p-4">
        {/* Top Section */}
        <div className="flex flex-col gap-4">
          {/* User Profile */}
          <div className="flex items-center gap-3 px-2 py-4">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-full w-10 h-10 flex items-center justify-center text-background-dark font-bold text-lg">
              JD
            </div>
            <p className="text-white font-medium text-sm">John Doe</p>
          </div>

          {/* History Section */}
          <div className="flex flex-col gap-1">
            <p className="text-text-secondary text-xs font-bold uppercase tracking-wider px-3 py-2">
              History
            </p>
            <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
              {conversations.length === 0 ? (
                <p className="text-text-secondary text-xs px-3 py-2 text-center">
                  No conversations yet
                </p>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`flex items-center gap-3 px-3 py-2 rounded-DEFAULT cursor-pointer transition-colors ${
                      currentConversation?.id === conv.id
                        ? 'bg-surface-dark text-primary'
                        : 'hover:bg-surface-dark/50 text-text-primary'
                    }`}
                    onClick={() => setCurrentConversation(conv)}
                  >
                    <span className="material-symbols-outlined text-lg flex-shrink-0">
                      chat_bubble
                    </span>
                    <p className="text-sm font-medium leading-normal truncate">{conv.title}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteConversation(conv.id)
                      }}
                      className="ml-auto text-text-secondary hover:text-primary transition-colors text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pinned Section */}
          <div className="flex flex-col gap-1">
            <p className="text-text-secondary text-xs font-bold uppercase tracking-wider px-3 py-2 mt-2">
              Pinned
            </p>
            <div className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT hover:bg-surface-dark/50 cursor-pointer text-text-secondary">
              <span className="material-symbols-outlined text-lg">push_pin</span>
              <p className="text-sm font-medium leading-normal truncate">
                Brand Voice Guidelines
              </p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT hover:bg-surface-dark/50 cursor-pointer text-text-secondary">
              <span className="material-symbols-outlined text-lg">push_pin</span>
              <p className="text-sm font-medium leading-normal truncate">Project Phoenix Deck</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-4">
          {/* New Conversation Button */}
          <button
            onClick={handleNewChat}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-DEFAULT h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] transition-transform hover:scale-105 glow-shadow"
          >
            <span className="truncate">New Conversation</span>
          </button>

          {/* Settings */}
          <div className="flex flex-col gap-1 border-t border-surface-dark pt-2">
            <div className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-surface-dark/50 rounded-DEFAULT text-text-secondary">
              <span className="material-symbols-outlined text-lg">settings</span>
              <p className="text-sm font-medium leading-normal">Settings</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-surface-dark/50 rounded-DEFAULT text-text-secondary">
              <span className="material-symbols-outlined text-lg">privacy_tip</span>
              <p className="text-sm font-medium leading-normal">Privacy</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-surface-dark/50 rounded-DEFAULT text-text-secondary">
              <span className="material-symbols-outlined text-lg">delete</span>
              <p className="text-sm font-medium leading-normal">Clear History</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
