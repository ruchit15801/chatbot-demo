/**
 * Generate or retrieve session ID
 */
export function getOrCreateSessionId() {
  let sessionId = localStorage.getItem('chatbot_sessionId');
  
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('chatbot_sessionId', sessionId);
  }
  
  return sessionId;
}
