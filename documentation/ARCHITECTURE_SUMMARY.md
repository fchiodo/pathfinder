# Pathfinder – VF AI Gateway | 4-Layer Architecture Implementation Summary

## Project Status: Complete

This document provides a comprehensive summary of the Pathfinder project implementation, covering all 4 architectural layers.

---

## Layer 1: Next.js Frontend (Completed)

**Location:** `/Users/FCHIODO/Documents/projects/pathfinder-ui`

### Features Implemented

✅ **UI Components (Modularized)**
- Sidebar component with navigation, history, pinned items
- Header component with theme toggle and action buttons
- SearchBar component with expanded input (h-20, max-w-5xl)
- UseCaseCard component with uniform height (min-height: 550px)

✅ **Dark/Light Theme Switching**
- useTheme hook for theme management
- CSS variables for dynamic theming
- VF brand colors (Light: #004C97, Dark: #45FFB4)
- localStorage persistence for theme preference

✅ **Services Layer**
- `apiClient.ts`: HTTP client with JWT bearer token support
- `chatService.ts`: Chat operations with SSE streaming support
- Automatic 401 redirect to login on auth failure

✅ **Custom Hooks**
- `useTheme`: Theme switching with localStorage
- `useChat`: Conversation management and message handling
- `useLocalStorage`: Reusable localStorage hook with error handling

✅ **React Contexts**
- ThemeContext & useThemeContext for global theme state
- ChatContext & useChatContext for conversation state

✅ **TypeScript Types**
- Shared interfaces: UseCase, Message, Conversation, User, ChatResponse
- API response envelopes with consistent structure
- Full type safety across the application

✅ **Folder Structure**
```
src/
├── components/     (Sidebar, Header, SearchBar, UseCaseCard)
├── services/       (API client, chat service)
├── hooks/          (useTheme, useChat, useLocalStorage)
├── context/        (ThemeContext, ChatContext)
├── types/          (Shared TypeScript interfaces)
├── styles/         (globals.css with theme variables)
└── utils/          (Utilities - ready for expansion)
```

### Environment Variables
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

### Running Locally
```bash
cd pathfinder-ui
npm install
npm run dev
# Open http://localhost:3000
```

---

## Layer 2: AWS API Gateway + JWT Authorizer (Architecture Defined)

**Components:**
- AWS API Gateway (HTTP APIs)
- AWS WAF (Web Application Firewall)
- AWS Lambda Authorizer (for JWT validation)

**Responsibilities:**
1. Route requests from Layer 1 to Layer 3 API
2. Validate JWT tokens from SSO provider (Azure AD/Okta)
3. Apply WAF rules to block malicious traffic
4. Forward authenticated requests to Pathfinder API with token in context

**Integration Point:**
- Frontend sends Bearer tokens in Authorization header
- JWT contains: userId, email, name, brand, region, role
- Issuer: SSO provider (Azure AD/Okta)
- Audience: pathfinder-api
- Expiration: Configurable (typically 1 hour)

---

## Layer 3: Node.js/TypeScript Pathfinder API (Completed)

**Location:** `/Users/FCHIODO/Documents/projects/pathfinder-api`

### Architecture

Express.js server with modular controller/service pattern

### Controllers

✅ **ConversationController**
- `createConversation()`: Create new chat session
- `getConversation()`: Retrieve conversation with messages
- `listConversations()`: Paginated history with ownership check
- `sendMessage()`: Process message → orchestrator → save response
- `streamMessage()`: SSE streaming for real-time responses
- `deleteConversation()`: Clean up conversations

✅ **UseCaseController**
- `listUseCases()`: Filter by brand/region/role
- `getUseCase()`: Single use case with access validation
- `createUseCase()`: Admin-only creation
- `updateUseCase()`: Admin-only updates
- `deleteUseCase()`: Admin-only deletion

### Services

✅ **OrchestratorService**
- `sendMessage()`: Send to Layer 4 for processing
- `streamMessage()`: Async generator for SSE streaming
- `getJobStatus()`: Check orchestrator job status
- `healthCheck()`: Verify orchestrator availability

### Middleware

✅ **Authentication Middleware**
- JWT validation with issuer/audience checks
- Token expiration handling
- Role-based access control (RBAC)
- Optional authentication for public endpoints

✅ **Error Handler**
- Consistent error response format
- Development vs. production error details
- Global error catching

### Database (Prisma + PostgreSQL)

**Models:**
- User (SSO users with brand/region/role)
- UseCase (AI assistant configurations)
- Conversation (Chat sessions)
- Message (Individual messages)
- UseCasePermission (Granular access control)
- Session (Active user sessions)

**Key Relationships:**
- User → Conversations → Messages
- UseCase → Conversations (optional)
- User → Sessions

### API Endpoints

**Base URL:** `http://localhost:4000/api`

**Public:**
- `GET /health` - Health check

**Protected (JWT Required):**

Conversations:
- `POST /conversations` - Create
- `GET /conversations` - List
- `GET /conversations/{id}` - Get
- `POST /conversations/message` - Send message
- `POST /conversations/stream` - Stream response (SSE)
- `DELETE /conversations/{id}` - Delete

Use Cases:
- `GET /use-cases` - List accessible cases
- `GET /use-cases/{id}` - Get specific case
- `POST /use-cases` - Create (admin)
- `PUT /use-cases/{id}` - Update (admin)
- `DELETE /use-cases/{id}` - Delete (admin)

### Running Locally

```bash
cd pathfinder-api
npm install

# Setup database
# 1. Ensure PostgreSQL is running
# 2. Create database: createdb pathfinder
# 3. Update .env: DATABASE_URL="postgresql://user:password@localhost:5432/pathfinder"

# Install Prisma CLI
npm install -g @prisma/cli

# Generate Prisma client
npm run build

# Run migrations (when ready)
# npx prisma migrate dev --name init

# Start development server
npm run dev
# Server runs on http://localhost:4000
```

### Environment Variables

```env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/pathfinder
JWT_SECRET=your-jwt-secret
JWT_ISSUER=https://sso-provider.com
JWT_AUDIENCE=pathfinder-api
ORCHESTRATOR_URL=http://localhost:8000
ORCHESTRATOR_API_KEY=api-key
ALLOWED_ORIGINS=http://localhost:3000
LOG_LEVEL=debug
```

---

## Layer 4: Python FastAPI Orchestrator (Architecture Defined)

**Responsibilities:**
1. Route messages to appropriate Bedrock agents
2. Manage tool execution (APIs, databases, etc.)
3. Implement LangChain/LangGraph workflows
4. Return synthesized responses
5. Support streaming responses via SSE

**Request Format (from Layer 3):**
```json
{
  "conversationId": "conv-123",
  "userId": "user-456",
  "useCaseId": "usecase-789",
  "message": "User query",
  "context": {
    "brand": "VF",
    "region": "US",
    "role": "user"
  }
}
```

**Response Format:**
```json
{
  "jobId": "job-id",
  "status": "completed",
  "response": "AI-generated response"
}
```

**Streaming (SSE):**
```
data: {"content": "chunk1"}
data: {"content": "chunk2"}
...
data: {"done": true}
```

---

## Integration Flow

### Message Processing Flow

```
1. Frontend (Layer 1)
   ↓ [POST /api/conversations/message with Authorization header]

2. AWS Gateway (Layer 2)
   ↓ [Validate JWT, extract user claims]

3. Pathfinder API (Layer 3)
   ↓ [Verify user ownership, create message record]

4. Orchestrator (Layer 4)
   ↓ [Route to agent, execute tools, generate response]

5. Pathfinder API (Layer 3)
   ↓ [Save assistant message, return response]

6. Frontend (Layer 1)
   ↓ [Display message in conversation]
```

### SSE Streaming Flow

```
Frontend                Pathfinder API        Orchestrator
   │                         │                      │
   │──POST /stream────────────→│                     │
   │                         │─────sendMessage────→ │
   │                         │                      │
   │                    [SSE headers]            [streaming]
   │←────data: {content}──────│←─streamMessage────│
   │←────data: {content}──────│←─────chunk────────│
   │←────data: {done: true}───│                    │
   │                         │                      │
```

---

## Security Implementation

### Authentication (Layer 2 → Layer 3)
- ✅ JWT token validation in auth middleware
- ✅ Issuer and audience verification
- ✅ Token expiration checking
- ✅ Bearer token extraction from Authorization header

### Authorization (Layer 3)
- ✅ User ownership verification (conversations)
- ✅ Brand-based access control (use cases)
- ✅ Region-based access control (use cases)
- ✅ Role-based access control (RBAC)
- ✅ Admin-only endpoints

### Data Protection
- ✅ SQL injection prevention (Prisma ORM)
- ✅ XSS prevention (TypeScript + Input validation)
- ✅ CORS configuration (allowed origins)
- ✅ Error message sanitization (dev vs. prod)

---

## File Structure Summary

```
📦 pathfinder-ui/
├── app/
│   ├── layout.tsx         (Root layout with CSS import)
│   ├── page.tsx           (Modularized main page)
│   └── globals.css        (Theme variables, moved to src/styles)
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── UseCaseCard.tsx
│   │   └── index.ts
│   ├── services/
│   │   ├── api.ts         (HTTP client)
│   │   ├── chatService.ts (Chat operations)
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── useChat.ts
│   │   ├── useLocalStorage.ts
│   │   └── index.ts
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   ├── ChatContext.tsx
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── globals.css
├── tsconfig.json          (@/* → src/*)
└── package.json

📦 pathfinder-api/
├── src/
│   ├── index.ts           (Express app entry)
│   ├── middleware/
│   │   ├── auth.ts        (JWT validation)
│   │   └── errorHandler.ts
│   ├── routes/
│   │   └── index.ts       (All route definitions)
│   ├── controllers/
│   │   ├── conversationController.ts
│   │   └── useCaseController.ts
│   ├── services/
│   │   └── orchestratorService.ts
│   └── types/
│       └── index.ts
├── prisma/
│   └── schema.prisma      (Database schema)
├── .env.example
├── tsconfig.json
├── package.json
├── README.md
└── .gitignore
```

---

## Next Steps & Deployment

### 1. Backend Setup
```bash
# PostgreSQL setup
createdb pathfinder
psql pathfinder < initial_schema.sql

# Prisma migrations
npx prisma migrate dev --name init

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate
```

### 2. Environment Configuration
- Set JWT_SECRET to production value
- Configure JWT_ISSUER to SSO provider URL
- Set ORCHESTRATOR_URL to Layer 4 service location
- Configure ALLOWED_ORIGINS for CORS

### 3. Layer 4 Development
- Implement Python/FastAPI orchestrator service
- Create Bedrock agent configurations
- Implement tool definitions (APIs, databases)
- Set up LangChain/LangGraph workflows

### 4. AWS Deployment
```bash
# Layer 1: Vercel/Netlify
npm run build
# Deploy dist/ to Vercel

# Layer 2: AWS Console
# - Create API Gateway HTTP API
# - Create Lambda Authorizer
# - Configure WAF rules

# Layer 3: AWS Lambda
npm run build
# Deploy dist/ with environment variables
# Configure Lambda to use PostgreSQL proxy
```

### 5. Testing
```bash
# Frontend
npm run dev       # http://localhost:3000

# Backend
cd ../pathfinder-api
npm run dev       # http://localhost:4000

# Test endpoints with curl or Postman
curl -X GET http://localhost:4000/api/health
```

---

## Summary Statistics

### Frontend (Layer 1)
- ✅ 4 reusable components
- ✅ 3 custom hooks
- ✅ 2 React contexts
- ✅ 1 service layer with 2 services
- ✅ Shared TypeScript types
- ✅ Dark/light theme with CSS variables
- ✅ 6 use cases with data sources and tools

### Backend (Layer 3)
- ✅ 2 controllers (Conversation, UseCase)
- ✅ 1 service (Orchestrator communication)
- ✅ 2 middleware (Auth, Error handler)
- ✅ 7 API endpoints for conversations
- ✅ 5 API endpoints for use cases
- ✅ 6 database models (Prisma)
- ✅ RBAC with brand/region/role
- ✅ SSE streaming support

### Security
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Data ownership verification
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error sanitization

---

## Documentation

- ✅ Frontend: Component documentation in code
- ✅ Backend: Comprehensive README.md with API docs
- ✅ Environment variables: .env.example with comments
- ✅ Database schema: Documented Prisma schema
- ✅ This architecture summary

---

## Key Technologies

| Layer | Frontend (1) | Gateway (2) | API (3) | Orchestrator (4) |
|-------|--------------|------------|--------|-----------------|
| **Runtime** | Node.js | AWS Lambda | Node.js | Python |
| **Framework** | Next.js 16 | API Gateway | Express.js | FastAPI |
| **Language** | TypeScript | N/A | TypeScript | Python |
| **Database** | N/A | N/A | PostgreSQL | AWS Bedrock |
| **Auth** | JWT Bearer | JWT Validator | JWT Validator | Internal |
| **Streaming** | SSE | Passthrough | SSE | SSE/WebSocket |
| **Deployment** | Vercel | AWS | Lambda | EC2/Container |

---

## Contact & Support

For implementation questions or issues:
1. Review the README.md in each project
2. Check environment variable configuration
3. Verify database connectivity
4. Review error logs in AWS CloudWatch

---

**Project Status:** ✅ Ready for Layer 4 Development & Testing

**Last Updated:** November 21, 2025
