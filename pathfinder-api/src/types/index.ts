// Request/Response types for Pathfinder API

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  brand: string;
  region: string;
  role: string;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export interface SendMessageRequest {
  conversationId?: string;
  useCaseId?: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  streaming?: boolean;
}

export interface ConversationResponse {
  id: string;
  userId: string;
  useCaseId?: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface CreateConversationRequest {
  useCaseId?: string;
  title?: string;
}

export interface UseCaseDTO {
  id: string;
  title: string;
  description: string;
  icon: string;
  dataSources: string[];
  tools: string[];
}

export interface ChatResponseDTO {
  conversationId: string;
  messageId: string;
  content: string;
  role: 'assistant';
  timestamp: string;
}

export interface OrchestratorRequest {
  conversationId: string;
  userId: string;
  useCaseId?: string;
  message: string;
  context: {
    brand: string;
    region: string;
    role: string;
  };
}

export interface OrchestratorResponse {
  jobId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  response: string;
  error?: string;
}
