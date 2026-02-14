import api from './authService';

/**
 * Send chat message
 */
export async function sendChatMessage(message, sessionId) {
    try {
        const response = await api.post('/chat', {
            message,
            sessionId
        });
        return {
            success: true,
            data: {
                response: response.data.response || response.data.reply || '',
                reply: response.data.reply || response.data.response || '',
                suggestions: response.data.suggestions || []
            }
        };
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to send message'
        };
    }
}

/**
 * Get analytics data
 */
export async function getAnalytics() {
    try {
        const response = await api.get('/analytics');
        return {
            success: true,
            data: response.data
        };
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch analytics'
        };
    }
}
