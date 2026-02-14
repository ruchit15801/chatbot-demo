# E-commerce Chatbot & Conversion Assistant

A production-structured, scalable full-stack AI-powered e-commerce chatbot system with frontend, backend, analytics, authentication, and Shopify embeddable script.

## Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Screenshots](#screenshots)
- [Features](#features)
- [API Documentation](#api-documentation)
- [Shopify Integration](#shopify-integration)
- [Architecture Explanation](#architecture-explanation)
- [Async Handling](#async-handling)
- [Debounce Usage](#debounce-usage)
- [Analytics Design](#analytics-design)
- [Production Improvements](#production-improvements)

## Project Overview

This is a complete full-stack e-commerce chatbot system that provides:

- User authentication (JWT-based)
- Interactive chatbot widget with rule-based AI responses
- Real-time analytics dashboard
- Shopify embeddable script for easy integration
- Production-ready architecture with proper error handling

## Architecture

The project follows a clean, modular monorepo structure:

```
ecommerce-chatbot/
│
├── frontend/          # React application (Vite)
├── backend/           # Node.js/Express API
├── shopify-embed/     # Standalone embeddable script
└── README.md
```

### Architecture Principles

- **Separation of Concerns**: Frontend, backend, and embed script are completely independent
- **Modular Design**: Each component has a single responsibility
- **Scalable Structure**: Easy to extend and maintain
- **Error Handling**: Centralized error handling middleware
- **Security**: JWT authentication, password hashing, input validation

## Tech Stack

### Frontend

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Plain CSS** - Styling (no UI libraries)

### Backend

- **Node.js** - Runtime environment
- **Express** - Web framework
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **UUID** - Session ID generation
- **CORS** - Cross-origin resource sharing
- **JSON File Storage** - Data persistence (no database)

## Project Structure

```
ecommerce-chatbot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   └── ChatbotWidget.jsx
│   │   ├── context/          # React Context providers
│   │   │   └── AuthContext.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/         # API service layers
│   │   │   ├── authService.js
│   │   │   └── chatService.js
│   │   ├── utils/            # Utility functions
│   │   │   ├── debounce.js
│   │   │   └── session.js
│   │   ├── styles/           # CSS files
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   └── ChatbotWidget.css
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/            # API route handlers
│   │   │   ├── auth.js
│   │   │   ├── chat.js
│   │   │   └── analytics.js
│   │   ├── middleware/       # Express middleware
│   │   │   ├── auth.js       # JWT authentication
│   │   │   ├── errorHandler.js
│   │   │   └── validateRequest.js
│   │   ├── services/         # Business logic
│   │   │   └── chatService.js
│   │   ├── models/           # Data models
│   │   │   └── User.js
│   │   ├── utils/            # Utility functions
│   │   │   └── fileUtils.js
│   │   └── server.js         # Express server setup
│   ├── data/                 # JSON data storage (auto-created)
│   │   ├── users.json
│   │   └── analytics.json
│   ├── .env.example
│   └── package.json
│
├── shopify-embed/
│   └── chatbot.js            # Standalone embeddable script
│
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository** (or navigate to project directory)

2. **Install all dependencies**:

   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../backend
   npm install
   ```

   Or use the convenience script:

   ```bash
   npm run install:all
   ```

## Environment Variables

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Important**:

- Change `JWT_SECRET` to a strong, random string in production
- Update `FRONTEND_URL` if your frontend runs on a different port

### Frontend Environment Variables (Optional)

Create a `.env` file in the `frontend/` directory if you need to override the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Development Mode

You need to run both frontend and backend simultaneously:

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Production Build

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
npm run preview
```

## Screenshots

> **Note:** Screenshot images should be placed in the `screenshots/` directory. See `screenshots/README.md` for details.

### Login Page

![Login Page](./screenshots/login-page.png)
_Clean and modern login interface with purple gradient background. Features email and password input fields with a "Sign In" button and "Sign up" link for new users._

### Dashboard with Analytics

![Dashboard Analytics](./screenshots/dashboard-analytics.png)
_Dashboard showing real-time analytics metrics:_

- **Total Messages**: 27
- **Total Sessions**: 2
- _Welcome banner with user greeting_
- _Analytics cards with visual icons_
- _Chatbot widget active on the page_

### Chatbot Widget - Product Suggestions

![Chatbot Widget Products](./screenshots/chatbot-widget-products.png)
_Interactive chatbot widget displaying:_

- Product listings (Shirts, Watches)
- Price information for each product
- Interactive suggestion buttons for quick actions
- Input field for user messages
- Smooth animations and modern UI

### Chatbot Widget - Active Conversation

![Chatbot Active](./screenshots/chatbot-active.png)
_Chatbot widget with active conversation showing:_

- Product recommendations (Casual shoes collection)
- Detailed product descriptions with pricing
- Interactive suggestion buttons ("Show me all casual shoes", "What about colors?", "Any special offers?")
- Message input field with send button
- Smooth UI with purple gradient header

## Features

### 1. Authentication System

- **User Registration**: Create new accounts with email and password
- **User Login**: Secure authentication with JWT tokens
- **Protected Routes**: Dashboard requires authentication
- **Session Management**: Tokens stored in localStorage
- **Password Security**: bcrypt hashing with salt rounds

### 2. Dashboard

- **Analytics Overview**: View total messages and sessions
- **Real-time Updates**: Refresh analytics data
- **User Information**: Display logged-in user email
- **Chatbot Preview**: Access chatbot widget on dashboard

### 3. Chatbot Widget

- **Floating Button**: Bottom-right corner toggle button
- **Smooth Animations**: Slide-up animations for chat window
- **Message History**: Scrollable conversation history
- **Typing Indicator**: Visual feedback during bot processing
- **Quick Suggestions**: Clickable suggestion buttons
- **Session Persistence**: Maintains conversation across page reloads

### 4. AI Chat Logic (Rule-Based)

The chatbot responds intelligently to:

- **Product Queries**: "shoe", "shirt", "watch" → Product suggestions
- **Price Filters**: "under $200", "below 100" → Filtered results
- **Discounts**: "discount", "sale", "promo" → Promotion information
- **Help Requests**: General assistance and guidance
- **Fallback**: Friendly default responses

### 5. Analytics Tracking

- **Message Counting**: Tracks every chat message
- **Session Tracking**: Unique session identification
- **Timestamp Logging**: Records when messages occur
- **Protected Endpoint**: Requires authentication to view

## API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication Endpoints

#### POST `/api/auth/register`

Register a new user.

**Request:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (201):**

```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "user@example.com"
  }
}
```

**Errors:**

- `400` - Validation error (missing fields, invalid email, short password)
- `409` - User already exists

#### POST `/api/auth/login`

Login with existing credentials.

**Request:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**

```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "user@example.com"
  }
}
```

**Errors:**

- `400` - Missing email or password
- `401` - Invalid credentials

### Chat Endpoints

#### POST `/api/chat`

Send a chat message and get AI response.

**Request:**

```json
{
  "message": "Show me shoes under 200",
  "sessionId": "session_1234567890_abc123"
}
```

**Response (200):**

```json
{
  "success": true,
  "reply": "Great choice! We have amazing shoes...",
  "response": "Great choice! We have amazing shoes...",
  "suggestions": [
    "Show me running shoes",
    "What about casual options?",
    "Any discounts?"
  ],
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

**Note:** The API supports both `reply` (assignment format) and `response` (extended format) for compatibility.

**Errors:**

- `400` - Missing or invalid message/sessionId

### Analytics Endpoints

#### GET `/api/analytics`

Get analytics data (requires authentication).

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200):**

```json
{
  "totalMessages": 150,
  "sessions": 45
}
```

**Errors:**

- `401` - Missing or invalid token
- `403` - Token expired

## Shopify Integration

### Step-by-Step Setup

1. **Prepare the Script**
   - The embeddable script is located at `shopify-embed/chatbot.js`
   - Update the `apiUrl` in the script to point to your production backend

2. **Access Shopify Admin**
   - Log in to your Shopify admin panel
   - Navigate to: **Online Store** → **Themes**

3. **Edit Theme Code**
   - Click **Actions** → **Edit code** on your active theme
   - Navigate to the **Assets** folder

4. **Upload Script**
   - Click **Add a new asset**
   - Choose **Create a blank file**
   - Name it: `chatbot.js`
   - Copy the entire contents of `shopify-embed/chatbot.js` into the file
   - Click **Save**

5. **Add Script to Theme**
   - Navigate to **Layout** → `theme.liquid` (or your main layout file)
   - Find the closing `</body>` tag
   - Add this line **before** `</body>`:

   ```liquid
   <script src="{{ 'chatbot.js' | asset_url }}"></script>
   ```

   - Click **Save**

6. **Configure API URL** (Important)
   - Before uploading, edit `chatbot.js` and update:

   ```javascript
   const CONFIG = {
     apiUrl: "https://your-production-backend.com/api", // Change this!
     // ... other config
   };
   ```

7. **Test**
   - Visit your storefront
   - You should see a floating chat button in the bottom-right corner
   - Click it to test the chatbot

### Customization

You can customize the chatbot appearance by modifying the `CONFIG` object in `chatbot.js`:

- `buttonColor`: Chat button gradient color
- `widgetWidth`: Chat window width
- `widgetHeight`: Chat window height

## Architecture Explanation

### Frontend Architecture

**Component Structure:**

- **Pages**: Top-level route components (Login, Register, Dashboard)
- **Components**: Reusable UI components (ChatbotWidget)
- **Context**: Global state management (AuthContext)
- **Services**: API communication layer
- **Utils**: Helper functions (debounce, session management)

**State Management:**

- React Context API for authentication state
- Local component state for UI interactions
- localStorage for persistent data (tokens, session IDs)

**Routing:**

- React Router for client-side navigation
- Protected routes using PrivateRoute component
- Automatic redirects based on authentication status

### Backend Architecture

**Layered Architecture:**

- **Routes**: Define API endpoints and HTTP methods
- **Middleware**: Handle authentication, validation, error handling
- **Services**: Business logic and AI processing
- **Models**: Data access layer (User model)
- **Utils**: File operations and helper functions

**Data Storage:**

- JSON files for simplicity (users.json, analytics.json)
- File-based operations with async/await
- Automatic directory creation

**Error Handling:**

- Centralized error middleware
- Consistent error response format
- Proper HTTP status codes

## Async Handling

### Frontend Async Patterns

**API Calls:**

```javascript
// Using async/await with try/catch
const result = await sendChatMessage(message, sessionId);
if (result.success) {
  // Handle success
} else {
  // Handle error
}
```

**Non-blocking UI:**

- All API calls are asynchronous
- Loading states prevent duplicate requests
- Error states don't block the UI
- Debounced input prevents excessive API calls

### Backend Async Patterns

**File Operations:**

```javascript
// All file operations use async/await
const users = await readJSONFile("users.json");
await writeJSONFile("users.json", updatedUsers);
```

**AI Processing:**

```javascript
// Simulated delay with Promise
await new Promise((resolve) => setTimeout(resolve, randomDelay));
```

**Error Propagation:**

- Errors caught in route handlers
- Passed to error middleware via `next(error)`
- Consistent error response format

## Debounce Usage

### Why Debounce?

Debouncing prevents excessive function calls, especially useful for:

- Input validation
- Search suggestions
- API calls triggered by typing

### Implementation

**Frontend (`utils/debounce.js`):**

```javascript
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
```

**Implementation Note:**

- Debouncing utility is available in `frontend/src/utils/debounce.js`
- Messages are only sent on explicit user action (Enter key or Send button)
- This approach is more appropriate than debouncing message sends, as it ensures clear user intent
- Debouncing is implemented for potential future enhancements (input validation, search suggestions)
- Current implementation prevents duplicate sends through `isSending` state management

**Benefits:**

- Prevents accidental multiple sends
- Better user experience
- Clear user intent before sending

## Analytics Design

### Data Structure

**Analytics JSON:**

```json
{
  "totalMessages": 150,
  "sessions": ["session_1", "session_2", ...],
  "timestamps": ["2024-01-01T12:00:00Z", ...]
}
```

### Tracking Flow

1. **Message Received**: Chat endpoint receives message
2. **Session Check**: Verify if sessionId is new
3. **Increment Counter**: Add to totalMessages
4. **Add Session**: If new, add to sessions Set
5. **Log Timestamp**: Record message time
6. **Persist Data**: Save to analytics.json

### Session Management

- **Session ID Generation**: `session_${timestamp}_${random}`
- **Storage**: localStorage in frontend
- **Uniqueness**: Set data structure prevents duplicates
- **Persistence**: Survives page reloads

### Analytics Endpoint

- **Authentication Required**: JWT token validation
- **Response Format**: Simplified view (totalMessages, sessions count)
- **Performance**: Efficient Set operations for session counting

## Production Improvements

### 1. Replace Rule Engine with LLM

**Current**: Rule-based pattern matching
**Improvement**: Integrate OpenAI, Anthropic, or similar LLM API

```javascript
// Example integration
const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [{ role: "user", content: message }],
});
```

**Benefits:**

- Natural language understanding
- Context awareness
- Better product recommendations

### 2. Use Redis for Session Management

**Current**: localStorage (client-side)
**Improvement**: Redis for server-side session storage

```javascript
// Example
await redis.set(
  `session:${sessionId}`,
  JSON.stringify(sessionData),
  "EX",
  3600,
);
```

**Benefits:**

- Centralized session management
- Better scalability
- Session expiration control

### 3. Use MongoDB for Data Storage

**Current**: JSON file storage
**Improvement**: MongoDB with Mongoose

```javascript
// Example schema
const UserSchema = new Schema({
  email: { type: String, unique: true },
  password: String,
  createdAt: Date,
});
```

**Benefits:**

- Better query capabilities
- Data relationships
- Scalability
- Backup and recovery

### 4. Add Rate Limiting

**Implementation**: Use `express-rate-limit`

```javascript
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
```

**Benefits:**

- Prevent abuse
- Protect against DDoS
- Fair resource usage

### 5. Add Logging

**Implementation**: Use Winston or Pino

```javascript
const logger = require("winston");

logger.info("User logged in", { userId, email });
logger.error("API error", { error, stack });
```

**Benefits:**

- Debugging
- Monitoring
- Audit trails
- Performance tracking

### 6. Use WebSockets

**Current**: HTTP polling/request-response
**Improvement**: WebSocket for real-time communication

```javascript
// Example with Socket.io
io.on("connection", (socket) => {
  socket.on("chat-message", async (data) => {
    const response = await processMessage(data.message);
    socket.emit("chat-response", response);
  });
});
```

**Benefits:**

- Real-time updates
- Lower latency
- Better user experience
- Reduced server load

### 7. Horizontal Scaling Strategy

**Current**: Single server instance
**Improvement**: Multi-instance deployment

**Components:**

- **Load Balancer**: Distribute requests (nginx, AWS ALB)
- **Session Store**: Redis (shared across instances)
- **Database**: MongoDB (shared data store)
- **File Storage**: S3 or similar (if needed)

**Architecture:**

```
[Load Balancer]
    ↓
[Instance 1] [Instance 2] [Instance 3]
    ↓            ↓            ↓
[Redis] ← → [MongoDB] ← → [File Storage]
```

**Benefits:**

- High availability
- Better performance
- Fault tolerance
- Easy scaling

### 8. Additional Improvements

- **Caching**: Redis for frequently accessed data
- **CDN**: Serve static assets via CDN
- **Monitoring**: APM tools (New Relic, Datadog)
- **Testing**: Unit tests, integration tests, E2E tests
- **CI/CD**: Automated deployment pipeline
- **Security**: HTTPS, security headers, input sanitization
- **Documentation**: API documentation (Swagger/OpenAPI)

## Troubleshooting

### Backend Issues

**Port already in use:**

```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process or change PORT in .env
```

**Data directory not created:**

- The `backend/data/` directory is auto-created on first run
- Ensure write permissions in the backend directory

### Frontend Issues

**CORS errors:**

- Ensure backend CORS is configured correctly
- Check `FRONTEND_URL` in backend `.env`

**API connection failed:**

- Verify backend is running
- Check `VITE_API_URL` in frontend `.env`
- Verify network connectivity

### Shopify Issues

**Script not loading:**

- Check browser console for errors
- Verify script path in theme.liquid
- Ensure API URL is correct in chatbot.js

**CORS errors in Shopify:**

- Backend must allow Shopify domain in CORS config
- Update `FRONTEND_URL` to include Shopify store URL

## License

This project is provided as-is for educational and development purposes.

## Contributing

This is a demonstration project. For production use, consider:

- Adding comprehensive tests
- Implementing security best practices
- Setting up proper CI/CD
- Adding monitoring and logging
- Following accessibility guidelines

## Support

For issues or questions:

1. Check the troubleshooting section
2. Review the code comments
3. Verify environment variables
4. Check server logs

---

**Built with care for modern e-commerce experiences**
