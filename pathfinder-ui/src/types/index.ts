export interface User {
  userId: string
  email: string
  name: string
  brand: string
  region: string
  role: string
}

export interface UseCase {
  id: string
  name: string
  description: string
  icon: string
  functions: string[]
  dataSources: string[]
  tools: string[]
  brand?: string
  region?: string
}

export interface Message {
  id: string
  conversationId: string
  content: string
  role: 'user' | 'assistant'
  createdAt: string
  updatedAt: string
}

export interface Conversation {
  id: string
  userId: string
  useCaseId?: string
  title: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}

export interface ChatResponse {
  success: boolean
  data?: {
    conversationId: string
    message: Message
    response?: string
  }
  error?: string
}

export interface StreamChunk {
  content?: string
  done?: boolean
  error?: string
}
