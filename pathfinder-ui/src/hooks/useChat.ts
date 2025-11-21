'use client'

import { useChatContext } from '@/context'
import type { ChatContextType } from '@/context/ChatContext'

export function useChat(): ChatContextType {
  return useChatContext()
}
