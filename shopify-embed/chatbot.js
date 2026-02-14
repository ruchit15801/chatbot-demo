/**
 * E-commerce Chatbot Widget - Shopify Embeddable Script
 */

(function () {
    'use strict';

    const CONFIG = {
        apiUrl: 'http://localhost:5000/api/chat',
        buttonColor: '#6366f1',
        secondaryColor: '#8b5cf6',
        widgetWidth: '400px',
        widgetHeight: '600px'
    };

    let isOpen = false;
    let messages = [];
    let sessionId = null;
    let isTyping = false;
    let isSending = false;
    let requestAbortController = null;

    function init() {
        try {
            sessionId = getOrCreateSessionId();

            messages.push({
                type: 'bot',
                content: "Hello! I'm your shopping assistant. How can I help you today?",
                timestamp: new Date()
            });

            injectStyles();

            createWidget();

            console.log('[Chatbot] Widget initialized successfully');
        } catch (error) {
            console.error('[Chatbot] Initialization error:', error);
        }
    }

    function getOrCreateSessionId() {
        try {
            let sessionId = localStorage.getItem('chatbot_sessionId');
            if (!sessionId || typeof sessionId !== 'string') {
                sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                localStorage.setItem('chatbot_sessionId', sessionId);
            }
            return sessionId;
        } catch (error) {
            console.error('[Chatbot] Session ID error:', error);
            return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }
    }

    function injectStyles() {
        const styleId = 'chatbot-widget-styles';
        if (document.getElementById(styleId)) return;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
      /* Chatbot Container */
      #chatbot-widget-container {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        position: fixed;
        z-index: 999999;
        box-sizing: border-box;
      }

      /* Toggle Button */
      #chatbot-toggle-btn {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, ${CONFIG.buttonColor} 0%, ${CONFIG.secondaryColor} 100%);
        color: white;
        border: none;
        cursor: pointer;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 1000001;
        outline: none;
      }

      /* Hide toggle button when chat window is open - use body class for reliable hiding */
      body.chatbot-open #chatbot-toggle-btn,
      #chatbot-toggle-btn.open {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }

      #chatbot-toggle-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 25px 50px -12px rgba(99, 102, 241, 0.5);
      }

      #chatbot-toggle-btn:active {
        transform: scale(0.95);
      }


      /* Chat Window */
      #chatbot-window {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: ${CONFIG.widgetWidth};
        max-width: calc(100vw - 4rem);
        height: ${CONFIG.widgetHeight};
        max-height: calc(100vh - 4rem);
        background: white;
        border-radius: 1rem;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        display: none;
        flex-direction: column;
        z-index: 1000000;
        border: 1px solid #e5e7eb;
        animation: slideUp 0.3s ease-out;
        overflow: hidden;
      }

      #chatbot-window.open {
        display: flex;
      }

      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(20px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      /* Header */
      #chatbot-header {
        background: linear-gradient(135deg, ${CONFIG.buttonColor} 0%, ${CONFIG.secondaryColor} 100%);
        color: white;
        padding: 1.25rem 1.5rem;
        border-radius: 1rem 1rem 0 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
      }

      #chatbot-header-content {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex: 1;
      }

      #chatbot-avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        flex-shrink: 0;
      }

      #chatbot-header-text h3 {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 600;
      }

      #chatbot-header-text p {
        margin: 0.25rem 0 0 0;
        font-size: 0.85rem;
        opacity: 0.9;
      }

      #chatbot-close-header {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
        flex-shrink: 0;
      }

      #chatbot-close-header:hover {
        background: rgba(255, 255, 255, 0.3);
        transform: scale(1.1);
      }

      /* Messages Container */
      #chatbot-messages {
        flex: 1;
        overflow-y: auto;
        padding: 1.5rem;
        background: #f9fafb;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        min-height: 0;
      }

      #chatbot-messages::-webkit-scrollbar {
        width: 6px;
      }

      #chatbot-messages::-webkit-scrollbar-thumb {
        background: #e5e7eb;
        border-radius: 3px;
      }

      #chatbot-messages::-webkit-scrollbar-thumb:hover {
        background: #9ca3af;
      }

      /* Message Styles */
      .chatbot-message {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        max-width: 80%;
        animation: messageSlide 0.3s ease-out;
      }

      @keyframes messageSlide {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .chatbot-message.user {
        align-self: flex-end;
        align-items: flex-end;
      }

      .chatbot-message.bot {
        align-self: flex-start;
        align-items: flex-start;
      }

      .chatbot-message-content {
        padding: 0.875rem 1.125rem;
        border-radius: 0.75rem;
        font-size: 0.95rem;
        line-height: 1.5;
        white-space: pre-wrap;
        word-wrap: break-word;
      }

      .chatbot-message.user .chatbot-message-content {
        background: linear-gradient(135deg, ${CONFIG.buttonColor} 0%, ${CONFIG.secondaryColor} 100%);
        color: white;
        border-bottom-right-radius: 0.25rem;
      }

      .chatbot-message.bot .chatbot-message-content {
        background: white;
        color: #1f2937;
        border: 1px solid #e5e7eb;
        border-bottom-left-radius: 0.25rem;
      }

      /* Suggestions */
      .chatbot-suggestions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.5rem;
      }

      .chatbot-suggestion-btn {
        background: white;
        color: ${CONFIG.buttonColor};
        border: 1px solid ${CONFIG.buttonColor};
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.85rem;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
        font-family: inherit;
      }

      .chatbot-suggestion-btn:hover {
        background: ${CONFIG.buttonColor};
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }

      .chatbot-suggestion-btn:active {
        transform: translateY(0);
      }

      /* Typing Indicator */
      .chatbot-typing {
        display: flex;
        gap: 0.5rem;
        padding: 1rem 1.25rem;
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 0.75rem;
        border-bottom-left-radius: 0.25rem;
        max-width: 80px;
        align-self: flex-start;
      }

      .chatbot-typing span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #9ca3af;
        animation: typing 1.4s infinite;
      }

      .chatbot-typing span:nth-child(2) {
        animation-delay: 0.2s;
      }

      .chatbot-typing span:nth-child(3) {
        animation-delay: 0.4s;
      }

      @keyframes typing {
        0%, 60%, 100% {
          transform: translateY(0);
          opacity: 0.7;
        }
        30% {
          transform: translateY(-10px);
          opacity: 1;
        }
      }

      /* Input Container */
      #chatbot-input-container {
        display: flex;
        gap: 0.75rem;
        padding: 1rem 1.5rem;
        background: white;
        border-top: 1px solid #e5e7eb;
        align-items: center;
        flex-shrink: 0;
      }

      #chatbot-input {
        flex: 1;
        min-width: 0;
        padding: 0.875rem 1rem;
        border: 2px solid #e5e7eb;
        border-radius: 0.5rem;
        font-size: 0.95rem;
        outline: none;
        transition: all 0.2s;
        background: #f9fafb;
        font-family: inherit;
      }

      #chatbot-input:focus {
        border-color: ${CONFIG.buttonColor};
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        background: white;
      }

      #chatbot-input:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      #chatbot-send-btn {
        width: 44px;
        height: 44px;
        min-width: 44px;
        border-radius: 0.5rem;
        background: linear-gradient(135deg, ${CONFIG.buttonColor} 0%, ${CONFIG.secondaryColor} 100%);
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        flex-shrink: 0;
      }

      #chatbot-send-btn:hover:not(:disabled) {
        transform: scale(1.05);
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }

      #chatbot-send-btn:active:not(:disabled) {
        transform: scale(0.95);
      }

      #chatbot-send-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      /* Error Message */
      .chatbot-error {
        background: #fef2f2;
        color: #ef4444;
        padding: 0.75rem 1rem;
        margin: 0 1rem;
        border-radius: 0.5rem;
        font-size: 0.85rem;
        text-align: center;
        border: 1px solid #fecaca;
      }

      /* Responsive */
      @media (max-width: 768px) {
        #chatbot-toggle-btn,
        #chatbot-window {
          bottom: 1rem;
          right: 1rem;
        }

        #chatbot-window {
          left: 1rem;
          width: auto;
          height: calc(100vh - 8rem);
        }

        .chatbot-message {
          max-width: 85%;
        }

        #chatbot-toggle-btn.open {
          display: none;
        }
      }

      @media (min-width: 769px) {
        #chatbot-toggle-btn.open {
          display: none;
        }
      }
    `;
        document.head.appendChild(style);
    }

    function createWidget() {
        const container = document.createElement('div');
        container.id = 'chatbot-widget-container';

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'chatbot-toggle-btn';
        toggleBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    `;
        toggleBtn.setAttribute('aria-label', 'Toggle chatbot');
        toggleBtn.onclick = toggleWidget;

        const window = document.createElement('div');
        window.id = 'chatbot-window';

        const header = document.createElement('div');
        header.id = 'chatbot-header';
        header.innerHTML = `
      <div id="chatbot-header-content">
        <div id="chatbot-avatar">🤖</div>
        <div id="chatbot-header-text">
          <h3>Shopping Assistant</h3>
          <p>Online • Ready to help</p>
        </div>
      </div>
      <button id="chatbot-close-header" aria-label="Close chat">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

        const messagesContainer = document.createElement('div');
        messagesContainer.id = 'chatbot-messages';

        const inputContainer = document.createElement('div');
        inputContainer.id = 'chatbot-input-container';

        const input = document.createElement('input');
        input.id = 'chatbot-input';
        input.type = 'text';
        input.placeholder = 'Type your message...';
        input.setAttribute('autocomplete', 'off');

        const sendBtn = document.createElement('button');
        sendBtn.id = 'chatbot-send-btn';
        sendBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="22" y1="2" x2="11" y2="13"></line>
        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
      </svg>
    `;
        sendBtn.setAttribute('aria-label', 'Send message');

        inputContainer.appendChild(input);
        inputContainer.appendChild(sendBtn);

        window.appendChild(header);
        window.appendChild(messagesContainer);
        window.appendChild(inputContainer);

        container.appendChild(toggleBtn);
        container.appendChild(window);

        document.body.appendChild(container);

        attachEventListeners();

        renderMessages();
    }

    function attachEventListeners() {
        const input = document.getElementById('chatbot-input');
        const sendBtn = document.getElementById('chatbot-send-btn');
        const closeBtn = document.getElementById('chatbot-close-header');

        if (!input || !sendBtn || !closeBtn) {
            console.error('[Chatbot] Failed to attach event listeners');
            return;
        }

        sendBtn.onclick = sendMessage;

        input.onkeypress = function (e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        };

        input.oninput = function () {
            updateSendButtonState();
        };

        closeBtn.onclick = function () {
            toggleWidget();
        };
    }

    function toggleWidget() {
        isOpen = !isOpen;
        const window = document.getElementById('chatbot-window');
        const btn = document.getElementById('chatbot-toggle-btn');
        const input = document.getElementById('chatbot-input');
        const container = document.getElementById('chatbot-widget-container');

        if (!window || !btn || !container) return;

        if (isOpen) {
            window.classList.add('open');
            if (btn.parentNode) {
                btn.parentNode.removeChild(btn);
            }
            document.body.classList.add('chatbot-open');
            setTimeout(() => {
                if (input) input.focus();
            }, 100);
        } else {
            window.classList.remove('open');
            document.body.classList.remove('chatbot-open');
            if (!document.getElementById('chatbot-toggle-btn')) {
                const newToggleBtn = document.createElement('button');
                newToggleBtn.id = 'chatbot-toggle-btn';
                newToggleBtn.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        `;
                newToggleBtn.setAttribute('aria-label', 'Toggle chatbot');
                newToggleBtn.onclick = toggleWidget;
                container.insertBefore(newToggleBtn, window);
            }
        }
    }

    function renderMessages() {
        const container = document.getElementById('chatbot-messages');
        if (!container) return;

        container.innerHTML = '';

        messages.forEach((msg, index) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chatbot-message ${msg.type}`;

            const contentDiv = document.createElement('div');
            contentDiv.className = 'chatbot-message-content';
            contentDiv.textContent = msg.content;

            messageDiv.appendChild(contentDiv);

            if (msg.type === 'bot' && msg.suggestions && Array.isArray(msg.suggestions) && msg.suggestions.length > 0) {
                const suggestionsDiv = document.createElement('div');
                suggestionsDiv.className = 'chatbot-suggestions';

                msg.suggestions.forEach((suggestion, idx) => {
                    const suggestionBtn = document.createElement('button');
                    suggestionBtn.className = 'chatbot-suggestion-btn';
                    suggestionBtn.textContent = suggestion;
                    suggestionBtn.setAttribute('data-suggestion-index', index);
                    suggestionBtn.setAttribute('data-suggestion-text', suggestion);
                    suggestionBtn.onclick = function () {
                        handleSuggestionClick(suggestion);
                    };
                    suggestionsDiv.appendChild(suggestionBtn);
                });

                messageDiv.appendChild(suggestionsDiv);
            }

            container.appendChild(messageDiv);
        });

        if (isTyping) {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chatbot-typing';
            typingDiv.innerHTML = '<span></span><span></span><span></span>';
            container.appendChild(typingDiv);
        }

        container.scrollTop = container.scrollHeight;
    }

    function updateSendButtonState() {
        const input = document.getElementById('chatbot-input');
        const sendBtn = document.getElementById('chatbot-send-btn');

        if (!input || !sendBtn) return;

        sendBtn.disabled = !input.value.trim() || isSending;
    }

    function handleSuggestionClick(suggestionText) {
        if (!suggestionText || isSending) return;

        const input = document.getElementById('chatbot-input');
        if (!input) return;

        input.value = suggestionText;

        sendMessage();
    }

    async function sendMessage() {
        const input = document.getElementById('chatbot-input');
        const sendBtn = document.getElementById('chatbot-send-btn');

        if (!input || !sendBtn) return;

        const message = input.value.trim();

        if (!message || isSending) return;

        input.value = '';
        updateSendButtonState();

        messages.push({
            type: 'user',
            content: message,
            timestamp: new Date()
        });
        renderMessages();

        isSending = true;
        input.disabled = true;
        sendBtn.disabled = true;

        isTyping = true;
        renderMessages();

        try {
            if (requestAbortController) {
                requestAbortController.abort();
            }

            requestAbortController = new AbortController();

            const response = await fetch(CONFIG.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: message,
                    sessionId: sessionId
                }),
                signal: requestAbortController.signal
            });

            if (requestAbortController.signal.aborted) {
                return;
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            isTyping = false;

            const botMessage = {
                type: 'bot',
                content: data.reply || data.response || 'Sorry, I encountered an error.',
                suggestions: data.suggestions || [],
                timestamp: new Date()
            };
            messages.push(botMessage);
            renderMessages();

            console.log('[Chatbot] Message sent successfully');

        } catch (error) {
            if (error.name === 'AbortError') {
                console.log('[Chatbot] Request aborted');
                return;
            }

            console.error('[Chatbot] Error sending message:', error);

            isTyping = false;

            const errorMessage = {
                type: 'bot',
                content: 'Sorry, server connection failed. Please try again.',
                timestamp: new Date()
            };
            messages.push(errorMessage);
            renderMessages();
        } finally {
            isSending = false;
            input.disabled = false;
            updateSendButtonState();

            if (isOpen) {
                setTimeout(() => input.focus(), 100);
            }

            requestAbortController = null;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
