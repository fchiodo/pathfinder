'use client'

import React, { createContext, ReactNode, useState } from 'react'
import { Conversation, Message } from '@/types'

export interface ChatContextType {
  conversations: Conversation[]
  currentConversation: Conversation | null
  setConversations: (conversations: Conversation[]) => void
  setCurrentConversation: (conversation: Conversation | null) => void
  addMessage: (message: Message) => void
  createConversation: (conversation: Conversation) => void
  deleteConversation: (id: string) => void
}

export const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null)

  const addMessage = (message: Message) => {
    if (currentConversation) {
      const updated = {
        ...currentConversation,
        messages: [...currentConversation.messages, message],
      }
      setCurrentConversation(updated)
      setConversations(
        conversations.map((conv) => (conv.id === updated.id ? updated : conv))
      )
    }
  }

  const createConversation = (conversation: Conversation) => {
    setConversations([conversation, ...conversations])
    setCurrentConversation(conversation)
  }

  const deleteConversation = (id: string) => {
    setConversations(conversations.filter((conv) => conv.id !== id))
    if (currentConversation?.id === id) {
      setCurrentConversation(null)
    }
  }

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        setConversations,
        setCurrentConversation,
        addMessage,
        createConversation,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChatContext() {
  const context = React.useContext(ChatContext)
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider')
  }
  return context
}
