import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { ConversationController } from '@/controllers/conversationController';
import { UseCaseController } from '@/controllers/useCaseController';

const router = Router();

// Health check (no auth required)
router.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok' });
});

// Conversation routes (auth required)
router.post('/conversations', authMiddleware, (req, res, next) => {
  ConversationController.createConversation(req, res).catch(next);
});

router.get('/conversations/:conversationId', authMiddleware, (req, res, next) => {
  ConversationController.getConversation(req, res).catch(next);
});

router.get('/conversations', authMiddleware, (req, res, next) => {
  ConversationController.listConversations(req, res).catch(next);
});

router.post('/conversations/message', authMiddleware, (req, res, next) => {
  ConversationController.sendMessage(req, res).catch(next);
});

router.post('/conversations/stream', authMiddleware, (req, res, next) => {
  ConversationController.streamMessage(req, res).catch(next);
});

router.delete('/conversations/:conversationId', authMiddleware, (req, res, next) => {
  ConversationController.deleteConversation(req, res).catch(next);
});

// Use case routes
router.get('/use-cases', authMiddleware, (req, res, next) => {
  UseCaseController.listUseCases(req, res).catch(next);
});

router.get('/use-cases/:useCaseId', authMiddleware, (req, res, next) => {
  UseCaseController.getUseCase(req, res).catch(next);
});

router.post('/use-cases', authMiddleware, (req, res, next) => {
  UseCaseController.createUseCase(req, res).catch(next);
});

router.put('/use-cases/:useCaseId', authMiddleware, (req, res, next) => {
  UseCaseController.updateUseCase(req, res).catch(next);
});

router.delete('/use-cases/:useCaseId', authMiddleware, (req, res, next) => {
  UseCaseController.deleteUseCase(req, res).catch(next);
});

export default router;
