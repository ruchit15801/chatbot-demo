import { readJSONFile, writeJSONFile, initJSONFile } from '../utils/fileUtils.js';

const ANALYTICS_FILE = 'analytics.json';

/**
 * Initialize analytics data
 */
async function initAnalytics() {
    const defaultData = {
        totalMessages: 0,
        sessions: [],
        timestamps: []
    };
    return await initJSONFile(ANALYTICS_FILE, defaultData);
}

/**
 * Convert Set to Array for JSON serialization
 */
function serializeAnalytics(analytics) {
    return {
        totalMessages: analytics.totalMessages,
        sessions: Array.from(analytics.sessions),
        timestamps: analytics.timestamps
    };
}

/**
 * Deserialize analytics from JSON
 */
function deserializeAnalytics(data) {
    let sessionsArray = [];

    if (Array.isArray(data.sessions)) {
        sessionsArray = data.sessions;
    } else if (data.sessions && typeof data.sessions === 'object') {
        if (Object.keys(data.sessions).length > 0) {
            sessionsArray = Object.keys(data.sessions);
        } else {
            sessionsArray = [];
        }
    }

    return {
        totalMessages: typeof data.totalMessages === 'number' ? data.totalMessages : 0,
        sessions: new Set(sessionsArray),
        timestamps: Array.isArray(data.timestamps) ? data.timestamps : []
    };
}

/**
 * Track message in analytics
 */
export async function trackMessage(sessionId) {
    let analytics = await readJSONFile(ANALYTICS_FILE);

    if (!analytics) {
        analytics = await initAnalytics();
    }

    if (!Array.isArray(analytics.sessions)) {
        analytics.sessions = [];
    }

    const analyticsData = deserializeAnalytics(analytics);

    analyticsData.totalMessages += 1;

    if (!analyticsData.sessions.has(sessionId)) {
        analyticsData.sessions.add(sessionId);
    }

    analyticsData.timestamps.push(new Date().toISOString());

    await writeJSONFile(ANALYTICS_FILE, serializeAnalytics(analyticsData));
}

/**
 * Get analytics data
 */
export async function getAnalytics() {
    let analytics = await readJSONFile(ANALYTICS_FILE);

    if (!analytics) {
        await initAnalytics();
        return {
            totalMessages: 0,
            sessions: 0
        };
    }

    if (!Array.isArray(analytics.sessions)) {
        analytics.sessions = [];
        await writeJSONFile(ANALYTICS_FILE, analytics);
    }

    const analyticsData = deserializeAnalytics(analytics);

    return {
        totalMessages: analyticsData.totalMessages,
        sessions: analyticsData.sessions.size
    };
}

/**
 * AI Chat Service - Rule-based response logic
 */
export async function processChatMessage(message) {
    const delay = Math.floor(Math.random() * 1000) + 500;
    await new Promise(resolve => setTimeout(resolve, delay));

    const lowerMessage = message.toLowerCase().trim();

    if (lowerMessage.includes('shoe') || lowerMessage.includes('shoes')) {
        return {
            response: "Great choice! We have amazing shoes available. Here are some popular options:\n\n• Running Shoes - $89.99\n• Casual Sneakers - $79.99\n• Formal Dress Shoes - $129.99\n• Athletic Boots - $99.99\n\nWould you like to see more details about any of these?",
            suggestions: ['Show me running shoes', 'What about casual options?', 'Any discounts?']
        };
    }

    if (lowerMessage.includes('shirt') || lowerMessage.includes('shirts')) {
        return {
            response: "We have a fantastic collection of shirts!\n\n• Classic T-Shirts - $24.99\n• Dress Shirts - $49.99\n• Polo Shirts - $34.99\n• Casual Button-Down - $39.99\n\nWhich style interests you?",
            suggestions: ['Show me dress shirts', 'Any polo options?', 'What sizes are available?']
        };
    }

    if (lowerMessage.includes('watch') || lowerMessage.includes('watches')) {
        return {
            response: "Our watch collection is stunning!\n\n• Smart Watch - $199.99\n• Classic Analog - $149.99\n• Sports Watch - $89.99\n• Luxury Timepiece - $299.99\n\nInterested in any of these?",
            suggestions: ['Tell me about smart watches', 'Show luxury options', 'Any discounts?']
        };
    }

    const priceMatch = lowerMessage.match(/(under|below|less than|maximum|max)\s*\$?(\d+)/i);
    if (priceMatch) {
        const maxPrice = parseInt(priceMatch[2]);
        return {
            response: `Perfect! Here are products under $${maxPrice}:\n\n• Casual T-Shirt - $24.99\n• Basic Sneakers - $59.99\n• Sports Watch - $89.99\n• Backpack - $45.99\n\nAll great options within your budget! Would you like more details?`,
            suggestions: ['Show me more options', 'What about discounts?', 'Tell me about sizes']
        };
    }

    if (lowerMessage.includes('discount') || lowerMessage.includes('sale') || lowerMessage.includes('promo')) {
        return {
            response: "Great news! We have several ongoing promotions:\n\n🎉 Flash Sale: 25% off on all shoes\n🎉 Weekend Special: Buy 2 get 1 free on shirts\n🎉 New Customer: 15% off first order\n\nUse code: WELCOME15 at checkout!\n\nWhat would you like to explore?",
            suggestions: ['Show me discounted shoes', 'Tell me about the weekend special', 'How do I use the code?']
        };
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('question')) {
        return {
            response: "I'm here to help! I can assist you with:\n\n• Finding products\n• Price information\n• Discounts and promotions\n• Product recommendations\n• Order support\n\nWhat would you like to know?",
            suggestions: ['Show me products', 'Tell me about discounts', 'How do I place an order?']
        };
    }

    if (lowerMessage.includes('running shoes') || lowerMessage.includes('running shoe')) {
        return {
            response: "Perfect choice! Our Running Shoes collection:\n\n• Pro Runner 2024 - $89.99\n  - Lightweight design\n  - Cushioned sole\n  - Available in 5 colors\n\n• Trail Runner - $94.99\n  - Waterproof\n  - Extra grip\n  - Perfect for trails\n\n• Speed Runner - $79.99\n  - Ultra-lightweight\n  - Breathable mesh\n  - Best for speed training\n\nWhich one interests you?",
            suggestions: ['Tell me more about Pro Runner', 'What sizes are available?', 'Any discounts on running shoes?']
        };
    }

    if (lowerMessage.includes('casual') && (lowerMessage.includes('shoe') || lowerMessage.includes('option'))) {
        return {
            response: "Great! Our Casual Sneakers collection:\n\n• Classic Canvas - $59.99\n  - Comfortable everyday wear\n  - Multiple colors\n\n• Sporty Casual - $69.99\n  - Modern design\n  - Perfect for walking\n\n• Premium Casual - $79.99\n  - High-quality materials\n  - Stylish look\n\nWould you like to see more?",
            suggestions: ['Show me all casual shoes', 'What about colors?', 'Any special offers?']
        };
    }

    if (lowerMessage.includes('dress shirt') || lowerMessage.includes('dress shirts')) {
        return {
            response: "Excellent! Our Dress Shirts collection:\n\n• Classic White Dress Shirt - $49.99\n  - 100% Cotton\n  - Professional fit\n  - Sizes: S, M, L, XL, XXL\n\n• Premium Dress Shirt - $59.99\n  - Wrinkle-free\n  - Multiple colors\n  - Perfect for office\n\n• Luxury Dress Shirt - $79.99\n  - Premium fabric\n  - Designer fit\n  - Available in 8 colors\n\nWhich style do you prefer?",
            suggestions: ['What sizes are available?', 'Show me colors', 'Any discounts?']
        };
    }

    if (lowerMessage.includes('polo') || lowerMessage.includes('polo shirt')) {
        return {
            response: "Our Polo Shirts are fantastic!\n\n• Classic Polo - $34.99\n  - Comfortable fit\n  - 6 colors available\n\n• Premium Polo - $44.99\n  - Moisture-wicking\n  - Athletic fit\n\n• Designer Polo - $54.99\n  - Premium quality\n  - Modern style\n\nWhat would you like to know?",
            suggestions: ['Show me all polo shirts', 'What colors?', 'Any special deals?']
        };
    }

    if (lowerMessage.includes('size') || lowerMessage.includes('sizes') || lowerMessage.includes('available')) {
        return {
            response: "We have a wide range of sizes available:\n\n• Clothing: XS, S, M, L, XL, XXL, XXXL\n• Shoes: 6, 7, 8, 9, 10, 11, 12, 13\n• Watches: Adjustable straps (fits all wrists)\n\nMost items are available in all sizes. Would you like to check availability for a specific product?",
            suggestions: ['Check shoe sizes', 'What about clothing sizes?', 'Show me products']
        };
    }

    if (lowerMessage.includes('smart watch') || lowerMessage.includes('smartwatch')) {
        return {
            response: "Our Smart Watch collection:\n\n• Pro Smart Watch - $199.99\n  - Fitness tracking\n  - Heart rate monitor\n  - 7-day battery\n  - Waterproof\n\n• Classic Smart Watch - $149.99\n  - Basic features\n  - 5-day battery\n  - Step counter\n\n• Premium Smart Watch - $249.99\n  - Advanced features\n  - GPS tracking\n  - 10-day battery\n  - Premium design\n\nWhich features interest you?",
            suggestions: ['Tell me about fitness features', 'What about battery life?', 'Any discounts?']
        };
    }

    if (lowerMessage.includes('luxury') || lowerMessage.includes('luxury option')) {
        return {
            response: "Our Luxury Collection:\n\n• Luxury Timepiece - $299.99\n  - Premium materials\n  - Swiss movement\n  - Leather strap\n\n• Designer Watch - $349.99\n  - Gold accents\n  - Sapphire crystal\n  - Limited edition\n\n• Premium Collection - $399.99\n  - Exclusive design\n  - Premium packaging\n  - Certificate of authenticity\n\nInterested in any of these?",
            suggestions: ['Tell me more about luxury watches', 'What about payment options?', 'Any warranty?']
        };
    }

    if (lowerMessage.includes('discounted shoe') || lowerMessage.includes('discount') && lowerMessage.includes('shoe')) {
        return {
            response: "Great news! Discounted Shoes available:\n\n🎉 Flash Sale - 25% OFF:\n• Running Shoes - Now $67.49 (was $89.99)\n• Casual Sneakers - Now $59.99 (was $79.99)\n• Athletic Boots - Now $74.99 (was $99.99)\n\n🎁 Special Offer:\n• Buy 2 Get 1 Free on all shoes\n• Use code: SHOES25\n\nLimited time offer! Which shoes interest you?",
            suggestions: ['Show me all discounted shoes', 'How do I use the code?', 'What sizes are available?']
        };
    }

    if (lowerMessage.includes('weekend special') || lowerMessage.includes('weekend')) {
        return {
            response: "Weekend Special - Buy 2 Get 1 Free!\n\n• Applies to all shirts\n• Mix and match any styles\n• No code needed - automatically applied at checkout\n• Valid until Sunday midnight\n\nExample:\n- Buy 2 Classic T-Shirts ($24.99 each)\n- Get 1 FREE\n- Total: $49.98 (save $24.99!)\n\nReady to shop?",
            suggestions: ['Show me shirts', 'How does it work?', 'Any other offers?']
        };
    }

    if (lowerMessage.includes('use the code') || lowerMessage.includes('how do i use') || lowerMessage.includes('code')) {
        return {
            response: "How to use discount codes:\n\n1. Add items to your cart\n2. Go to checkout\n3. Look for 'Discount Code' or 'Promo Code' field\n4. Enter your code (e.g., WELCOME15)\n5. Click 'Apply'\n6. Discount will be applied automatically\n\nCurrent active codes:\n• WELCOME15 - 15% off first order\n• SHOES25 - 25% off all shoes\n• WEEKEND - Buy 2 Get 1 Free on shirts\n\nNeed help with checkout?",
            suggestions: ['Show me products', 'Tell me about shipping', 'What about returns?']
        };
    }

    if (lowerMessage.includes('more option') || lowerMessage.includes('more options') || lowerMessage.includes('show me more')) {
        return {
            response: "Here are more options for you:\n\n• Premium Collection - Higher quality items\n• Budget-Friendly - Great value products\n• New Arrivals - Latest styles\n• Best Sellers - Most popular items\n• Sale Items - Special discounts\n\nWhat category interests you?",
            suggestions: ['Show me premium products', 'What are the best sellers?', 'Any new arrivals?']
        };
    }

    if (lowerMessage.includes('show me product') || lowerMessage.includes('what product') || lowerMessage.includes('product')) {
        return {
            response: "We have a fantastic range of products:\n\n👟 SHOES:\n• Running Shoes - $89.99\n• Casual Sneakers - $79.99\n• Formal Dress Shoes - $129.99\n\n👔 SHIRTS:\n• Classic T-Shirts - $24.99\n• Dress Shirts - $49.99\n• Polo Shirts - $34.99\n\n⌚ WATCHES:\n• Smart Watch - $199.99\n• Classic Analog - $149.99\n• Sports Watch - $89.99\n\nWhat would you like to explore?",
            suggestions: ['Show me shoes', 'Tell me about shirts', 'What watches do you have?']
        };
    }

    if (lowerMessage.includes('place an order') || lowerMessage.includes('how to order') || lowerMessage.includes('order')) {
        return {
            response: "Placing an order is easy!\n\n1. Browse our products\n2. Select size/color\n3. Click 'Add to Cart'\n4. Review your cart\n5. Click 'Checkout'\n6. Enter shipping details\n7. Choose payment method\n8. Complete payment\n9. Receive confirmation email\n\nWe offer:\n• Free shipping on orders over $50\n• Secure payment options\n• 30-day return policy\n\nNeed help with anything?",
            suggestions: ['Tell me about shipping', 'What payment methods?', 'What about returns?']
        };
    }

    return {
        response: "Thanks for your message! I can help you find:\n\n• Shoes\n• Shirts\n• Watches\n• Products by price range\n• Discounts and promotions\n\nWhat are you looking for today?",
        suggestions: ['Show me shoes', 'Tell me about discounts', 'What products do you have?']
    };
}
