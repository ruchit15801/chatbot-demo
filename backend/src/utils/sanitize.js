/**
 * Input Sanitization Utilities
 * Prevents XSS and injection attacks
 */

/**
 * Sanitize string input
 * Removes potentially dangerous characters
 */
export function sanitizeString(input) {
    if (typeof input !== 'string') {
        return '';
    }

    return input
        .trim()
        .replace(/[<>]/g, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+=/gi, '')
        .substring(0, 1000);
}

/**
 * Sanitize email input
 */
export function sanitizeEmail(email) {
    if (typeof email !== 'string') {
        return '';
    }

    return email.trim().toLowerCase().substring(0, 255);
}

/**
 * Validate and sanitize message
 */
export function sanitizeMessage(message) {
    if (typeof message !== 'string') {
        return '';
    }

    const cleaned = message.trim().replace(/\s+/g, ' ');

    return cleaned.substring(0, 500);
}

/**
 * Sanitize session ID
 */
export function sanitizeSessionId(sessionId) {
    if (typeof sessionId !== 'string') {
        return '';
    }

    return sessionId.replace(/[^a-zA-Z0-9_-]/g, '').substring(0, 100);
}
