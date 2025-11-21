import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '@/middleware/errorHandler';
import { SendMessageRequest, ChatResponseDTO } from '@/types';
import { orchestratorService } from '@/services/orchestratorService';

const prisma = new PrismaClient();

export class ConversationController {
  /**
   * Create a new conversation
   */
  static async createConversation(req: Request, res: Response): Promise<void> {
    const userId = req.user?.userId;
    if (!userId) {
      throw new ApiError(401, 'Authentication required');
    }

    const { useCaseId, title } = req.body;

    const conversation = await prisma.conversation.create({
      data: {
        userId,
        useCaseId: useCaseId || null,
        title: title || `New Conversation ${new Date().toLocaleDateString()}`,
      },
    });

    res.status(201).json({
      success: true,
      data: conversation,
    });
  }

  /**
   * Get a conversation and its messages
   */
  static async getConversation(req: Request, res: Response): Promise<void> {
    const { conversationId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      throw new ApiError(401, 'Authentication required');
    }

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: { messages: true },
    });

    if (!conversation) {
      throw new ApiError(404, 'Conversation not found');
    }

    // Verify ownership
    if (conversation.userId !== userId) {
      throw new ApiError(403, 'Unauthorized to access this conversation');
    }

    res.json({
      success: true,
      data: conversation,
    });
  }

  /**
   * List conversations for a user
   */
  static async listConversations(req: Request, res: Response): Promise<void> {
    const userId = req.user?.userId;
    if (!userId) {
      throw new ApiError(401, 'Authentication required');
    }

    const limit = Math.min(parseInt(req.query.limit as string) || 10, 50);
    const offset = parseInt(req.query.offset as string) || 0;

    const [conversations, total] = await Promise.all([
      prisma.conversation.findMany({
        where: { userId },
        orderBy: { updatedAt: 'desc' },
        skip: offset,
        take: limit,
      }),
      prisma.conversation.count({ where: { userId } }),
    ]);

    res.json({
      success: true,
      data: {
        conversations,
        total,
      },
    });
  }

  /**
   * Send a message and get a response
   * Integrates with Layer 4 (Orchestrator)
   */
  static async sendMessage(req: Request, res: Response): Promise<void> {
    const userId = req.user?.userId;
    if (!userId) {
      throw new ApiError(401, 'Authentication required');
    }

    const { conversationId, useCaseId, content }: SendMessageRequest = req.body;

    if (!content || !content.trim()) {
      throw new ApiError(400, 'Message content is required');
    }

    // Validate or create conversation
    let convId = conversationId;
    if (!convId) {
      const conversation = await prisma.conversation.create({
        data: {
          userId,
          useCaseId: useCaseId || null,
          title: content.substring(0, 50),
        },
      });
      convId = conversation.id;
    } else {
      // Verify conversation ownership
      const conversation = await prisma.conversation.findUnique({
        where: { id: convId },
      });
      if (!conversation || conversation.userId !== userId) {
        throw new ApiError(403, 'Unauthorized to access this conversation');
      }
    }

    // Save user message
    const userMessage = await prisma.message.create({
      data: {
        conversationId: convId,
        role: 'user',
        content,
      },
    });

    // Call orchestrator
    try {
      const orchestratorResponse = await orchestratorService.sendMessage({
        conversationId: convId,
        userId,
        useCaseId: useCaseId || undefined,
        message: content,
        context: {
          brand: req.user?.brand || '',
          region: req.user?.region || '',
          role: req.user?.role || 'user',
        },
      });

      // Save assistant message
      const assistantMessage = await prisma.message.create({
        data: {
          conversationId: convId,
          role: 'assistant',
          content: orchestratorResponse.response,
          orchestratorId: orchestratorResponse.jobId,
        },
      });

      // Update conversation updated timestamp
      await prisma.conversation.update({
        where: { id: convId },
        data: { updatedAt: new Date() },
      });

      const response: ChatResponseDTO = {
        conversationId: convId,
        messageId: assistantMessage.id,
        content: assistantMessage.content,
        role: 'assistant',
        timestamp: assistantMessage.createdAt.toISOString(),
      };

      res.json({
        success: true,
        data: response,
      });
    } catch (error) {
      console.error('Error calling orchestrator:', error);
      throw new ApiError(
        500,
        'Failed to process message',
        error instanceof Error ? error.message : error
      );
    }
  }

  /**
   * Stream a message response using Server-Sent Events
   */
  static async streamMessage(req: Request, res: Response): Promise<void> {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
      return;
    }

    const { conversationId, useCaseId, content }: SendMessageRequest = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({
        success: false,
        error: 'Message content is required',
      });
      return;
    }

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    try {
      // Validate or create conversation
      let convId = conversationId;
      if (!convId) {
        const conversation = await prisma.conversation.create({
          data: {
            userId,
            useCaseId: useCaseId || null,
            title: content.substring(0, 50),
          },
        });
        convId = conversation.id;
      }

      // Save user message
      const userMessage = await prisma.message.create({
        data: {
          conversationId: convId,
          role: 'user',
          content,
        },
      });

      // Send conversation ID
      res.write(`data: ${JSON.stringify({ conversationId: convId })}\n\n`);

      // Stream from orchestrator
      let fullResponse = '';

      for await (const chunk of orchestratorService.streamMessage({
        conversationId: convId,
        userId,
        useCaseId: useCaseId || undefined,
        message: content,
        context: {
          brand: req.user?.brand || '',
          region: req.user?.region || '',
          role: req.user?.role || 'user',
        },
      })) {
        fullResponse += chunk;
        res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`);
      }

      // Save assistant message
      const assistantMessage = await prisma.message.create({
        data: {
          conversationId: convId,
          role: 'assistant',
          content: fullResponse,
        },
      });

      // Send completion signal
      res.write(`data: ${JSON.stringify({ messageId: assistantMessage.id, done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error('Error streaming message:', error);
      res.write(
        `data: ${JSON.stringify({
          error: error instanceof Error ? error.message : 'Unknown error',
        })}\n\n`
      );
      res.end();
    }
  }

  /**
   * Delete a conversation
   */
  static async deleteConversation(req: Request, res: Response): Promise<void> {
    const { conversationId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      throw new ApiError(401, 'Authentication required');
    }

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation) {
      throw new ApiError(404, 'Conversation not found');
    }

    if (conversation.userId !== userId) {
      throw new ApiError(403, 'Unauthorized to delete this conversation');
    }

    await prisma.conversation.delete({
      where: { id: conversationId },
    });

    res.json({
      success: true,
      message: 'Conversation deleted',
    });
  }
}
