import { apiClient } from './api'
import { Conversation, ChatResponse, StreamChunk } from '@/types'

export const chatService = {
  async createConversation(title: string, useCaseId?: string): Promise<Conversation> {
    return apiClient.post('/conversations', { title, useCaseId })
  },

  async getConversation(id: string): Promise<Conversation> {
    return apiClient.get(`/conversations/${id}`)
  },

  async listConversations(): Promise<Conversation[]> {
    const response = await apiClient.get<{ conversations: Conversation[] }>(
      '/conversations'
    )
    return response.conversations
  },

  async sendMessage(conversationId: string, content: string): Promise<ChatResponse> {
    return apiClient.post('/conversations/message', {
      conversationId,
      content,
    })
  },

  async deleteConversation(id: string): Promise<void> {
    await apiClient.delete(`/conversations/${id}`)
  },

  async *streamMessage(conversationId: string, content: string): AsyncGenerator<StreamChunk> {
    const generator = apiClient.stream('/conversations/stream', {
      conversationId,
      content,
    })

    for await (const data of generator) {
      try {
        const parsed = JSON.parse(data)
        yield parsed
      } catch (error) {
        console.error('Failed to parse stream chunk:', error)
      }
    }
  },

  async getUseCases(): Promise<any[]> {
    const response = await apiClient.get<{ useCases: any[] }>('/use-cases')
    return response.useCases || []
  },

  async getUseCase(id: string): Promise<any> {
    return apiClient.get(`/use-cases/${id}`)
  },

  async healthCheck(): Promise<boolean> {
    try {
      const response = await apiClient.get<{ success: boolean }>('/health')
      return response.success
    } catch {
      return false
    }
  },
}
