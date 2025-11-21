import axios, { AxiosInstance } from 'axios';
import { OrchestratorRequest, OrchestratorResponse } from '@/types';

class OrchestratorService {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.ORCHESTRATOR_URL || 'http://localhost:8000';
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 30000,
      headers: {
        'X-API-Key': process.env.ORCHESTRATOR_API_KEY || 'default-key',
      },
    });
  }

  /**
   * Send a message to the orchestrator for processing
   * The orchestrator (Layer 4) will:
   * 1. Route to appropriate Bedrock agent
   * 2. Execute tools/APIs as needed
   * 3. Return synthesized response
   */
  async sendMessage(request: OrchestratorRequest): Promise<OrchestratorResponse> {
    try {
      const response = await this.client.post<OrchestratorResponse>(
        '/api/orchestrator/chat',
        request
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Orchestrator error: ${error.response?.status} - ${error.response?.data?.error || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * Stream response from orchestrator using Server-Sent Events
   * Allows real-time response streaming to the client
   */
  async *streamMessage(
    request: OrchestratorRequest
  ): AsyncGenerator<string, void, unknown> {
    try {
      const response = await this.client.post(
        '/api/orchestrator/chat/stream',
        request,
        {
          responseType: 'stream',
        }
      );

      const stream = response.data;

      for await (const chunk of stream) {
        const text = chunk.toString('utf-8');
        const lines = text.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                yield data.content;
              }
            } catch (e) {
              // Ignore parsing errors for keep-alive comments
            }
          }
        }
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Orchestrator streaming error: ${error.response?.status} - ${error.response?.data?.error || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * Get the status of a processing job
   */
  async getJobStatus(jobId: string): Promise<OrchestratorResponse> {
    try {
      const response = await this.client.get<OrchestratorResponse>(
        `/api/orchestrator/job/${jobId}`
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to get job status: ${error.response?.status} - ${error.response?.data?.error || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * Check if orchestrator is healthy
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('Orchestrator health check failed:', error);
      return false;
    }
  }
}

export const orchestratorService = new OrchestratorService();
