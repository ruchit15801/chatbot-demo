import express from 'express';
import { processChatMessage, trackMessage } from '../services/chatService.js';
import { sanitizeMessage, sanitizeSessionId } from '../utils/sanitize.js';

const router = express.Router();

/**
 * POST /api/chat
 * Process chat message
 */
router.post('/', async (req, res, next) => {
    try {
        const { message, sessionId } = req.body;

        if (!message || typeof message !== 'string' || message.trim().length === 0) {
            return res.status(400).json({ error: 'Message is required and must be a non-empty string' });
        }

        if (!sessionId || typeof sessionId !== 'string') {
            return res.status(400).json({ error: 'Session ID is required' });
        }

        const sanitizedMessage = sanitizeMessage(message);
        const sanitizedSessionId = sanitizeSessionId(sessionId);

        if (!sanitizedMessage || sanitizedMessage.length === 0) {
            return res.status(400).json({ error: 'Invalid message format' });
        }

        if (!sanitizedSessionId || sanitizedSessionId.length === 0) {
            return res.status(400).json({ error: 'Invalid session ID format' });
        }

        await trackMessage(sanitizedSessionId);

        const result = await processChatMessage(sanitizedMessage);

        // Support both "reply" (assignment format) and "response" (extended format)
        res.json({
            success: true,
            reply: result.response, // Assignment format
            response: result.response, // Extended format for compatibility
            suggestions: result.suggestions || [],
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

export default router;
