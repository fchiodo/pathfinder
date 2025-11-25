# Pathfinder VF AI Gateway - Complete Technology Stack & Architecture

## Project Overview

**Pathfinder** is a 4-layer VF AI Gateway application designed to provide enterprise users with an intelligent conversational assistant. It implements a clear separation of concerns across frontend, API gateway, backend API, and AI orchestration layers.

**Current Status:**
- ✅ Layer 1 (Frontend): Complete
- ✅ Layer 2 (Gateway): Architecture defined
- ✅ Layer 3 (API): Complete
- ⏳ Layer 4 (Orchestrator): Architecture defined, awaiting implementation

---

## Layer 1: Next.js Frontend

### Overview
The user-facing web application built with Next.js 14, TypeScript, and Tailwind CSS. Provides conversation management, theme switching, and AI use case selection.

### Location
`pathfinder-ui/`

### Core Technologies

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Next.js | 14.0.0 |
| Runtime | Node.js | 18+ |
| Language | TypeScript | 5.3.0 |
| Styling | Tailwind CSS | 4.1.17 |
| UI Library | React | 18.2.0 |
| HTTP Client | Fetch API (native) | - |
| State Management | React Context | 18.2.0 |
| Build Tool | Webpack (via Next.js) | Built-in |

### Project Structure

```
pathfinder-ui/
├── app/
│   ├── layout.tsx              # Root layout with theme setup
│   ├── page.tsx                # Main page component
│   ├── providers.tsx           # Context providers wrapper
│   └── globals.css             # Theme variables, dark/light modes
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── Sidebar.tsx         # Conversation history sidebar
│   │   ├── Header.tsx          # Theme toggle & actions
│   │   ├── SearchBar.tsx       # Message input field
│   │   ├── UseCaseCard.tsx     # Use case display cards
│   │   └── index.ts            # Component exports
│   ├── services/               # API communication layer
│   │   ├── api.ts              # HTTP client with JWT auth
│   │   ├── chatService.ts      # Chat operations
│   │   └── index.ts            # Service exports
│   ├── hooks/                  # Custom React hooks
│   │   ├── useTheme.ts         # Theme management
│   │   ├── useChat.ts          # Chat state management
│   │   ├── useLocalStorage.ts  # localStorage wrapper
│   │   └── index.ts            # Hook exports
│   ├── context/                # React Context providers
│   │   ├── ThemeContext.tsx    # Global theme state
│   │   ├── ChatContext.tsx     # Global chat state
│   │   └── index.ts            # Context exports
│   ├── types/                  # TypeScript interfaces
│   │   └── index.ts            # Frontend type definitions
│   ├── styles/                 # Global styles
│   │   └── globals.css         # CSS variables & theme
│   └── utils/                  # Utility functions
│       └── useCases.ts         # Default use case data
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Key Features

#### 1. UI Components

**Sidebar Component**
- Displays user profile
- Shows conversation history
- Lists pinned items
- Access to settings

**Header Component**
- Theme toggle button
- Action buttons
- User menu

**SearchBar Component**
- Expandable message input (h-20, max-w-5xl)
- Send message functionality
- Clear/reset controls

**UseCaseCard Component**
- Displays AI use cases
- Uniform height (min-height: 550px)
- Highlights available tools and data sources

#### 2. Dark/Light Theme System

**CSS Variables for Dynamic Theming:**
```css
/* Light Mode */
--primary: #004C97
--secondary: #6AE1FF
--background: #FFFFFF
--surface: #F5F5F5

/* Dark Mode */
--primary: #45FFB4
--secondary: #6AE1FF
--background-dark: #050A0F
--surface-dark: #0E1720
--text-primary: #E1E3E6
--text-secondary: #9abcae
```

**Features:**
- localStorage persistence
- System preference detection (prefers-color-scheme)
- Real-time toggle without page reload
- Tailwind Dark Mode integration

#### 3. State Management Architecture

**ThemeContext:**
```typescript
{
  theme: 'light' | 'dark'
  toggleTheme(): void
}
```

**ChatContext:**
```typescript
{
  conversations: Conversation[]
  currentConversation: Conversation | null
  setConversations(): Manage conversation list
  setCurrentConversation(): Switch active conversation
  addMessage(): Add message to conversation
  createConversation(): Start new conversation
  deleteConversation(): Remove conversation
}
```

#### 4. Services Layer

**api.ts (ApiClient Class)**
- Singleton HTTP client using Fetch API
- JWT Bearer token management (localStorage)
- Automatic Authorization header injection
- 401 error handling with redirect
- Generic request method (GET, POST, PUT, DELETE)
- Streaming support for Server-Sent Events

**chatService.ts**
- Conversation CRUD operations
- Message sending and streaming
- Use case operations
- Health check endpoint

#### 5. Custom Hooks

**useTheme.ts**
- Access theme from ThemeContext
- Toggle theme functionality
- Automatic localStorage sync

**useChat.ts**
- Access ChatContext
- Manage conversations and messages
- Create/delete conversations

**useLocalStorage.ts**
- Generic localStorage hook
- Error handling
- Type-safe storage

#### 6. TypeScript Interfaces

```typescript
interface User {
  userId: string
  email: string
  name: string
  brand: string
  region: string
  role: string
}

interface UseCase {
  id: string
  name: string
  description: string
  icon: string
  dataSources: string[]
  tools: string[]
  brand?: string
  region?: string
}

interface Message {
  id: string
  conversationId: string
  content: string
  role: 'user' | 'assistant'
  createdAt: string
  updatedAt: string
}

interface Conversation {
  id: string
  userId: string
  useCaseId?: string
  title: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}

interface ChatResponse {
  success: boolean
  data?: { conversationId: string; message: Message; response?: string }
  error?: string
}

interface StreamChunk {
  content?: string
  done?: boolean
  error?: string
}
```

#### 7. Tailwind Configuration

```typescript
colors: {
  primary: '#45FFB4'              // Neon green
  secondary: '#6AE1FF'            // Cyan
  'background-dark': '#050A0F'   // Very dark blue
  'surface-dark': '#0E1720'      // Slightly lighter blue
  'text-primary': '#E1E3E6'      // Light gray
  'text-secondary': '#9abcae'    // Muted green
}
```

### Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

### Running Locally

```bash
npm install
npm run dev
# Server runs on http://localhost:3000
```

### Key Scripts

```bash
npm run dev           # Start development server
npm run build         # Production build
npm run start         # Run production build
npm run lint          # ESLint check
npm run typecheck     # TypeScript verification
```

---

## Layer 2: AWS API Gateway + JWT Authorizer

### Overview
Cloud infrastructure layer that routes requests from the frontend to the backend API with JWT authentication and WAF protection.

### Components

#### AWS API Gateway (HTTP APIs)
- Routes incoming requests to Layer 3
- CORS headers and preflight handling
- REST endpoint mapping
- SSL/TLS encryption

#### AWS WAF (Web Application Firewall)
- Blocks malicious traffic patterns
- Rate limiting
- IP reputation filtering
- Protocol attack prevention

#### AWS Lambda Authorizer
- JWT token validation
- User claims extraction
- Token signature verification
- Issue and audience validation

### JWT Token Specification

**Issuer:** Azure AD or Okta (enterprise SSO)

**Audience:** pathfinder-api

**Token Payload:**
```json
{
  "userId": "user-123",
  "email": "user@company.com",
  "name": "User Name",
  "brand": "VF",
  "region": "US",
  "role": "user",
  "iat": 1632543200,
  "exp": 9999999999,
  "iss": "https://sso-provider.com",
  "aud": "pathfinder-api"
}
```

### Data Flow

1. Frontend sends request with `Authorization: Bearer <token>` header
2. API Gateway routes to Lambda Authorizer
3. Authorizer validates token signature and claims
4. Authorized request forwarded to Layer 3 with user context
5. Layer 3 receives request with populated `req.user`

### Deployment Configuration

- Region: us-east-1 (configurable)
- Environment: Development, Staging, Production
- WAF Rules: AWS Managed Rules for Common Rule Set
- Rate Limit: 10,000 requests per 5 minutes per IP

---

## Layer 3: Node.js/TypeScript Pathfinder API

### Overview
Backend API server that manages conversations, authenticates users, and orchestrates AI responses. Built with Express.js and PostgreSQL.

### Location
`pathfinder-api/`

### Core Technologies

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Express.js | 4.18.2 |
| Alternative | Fastify | 4.25.2 |
| Runtime | Node.js | 18+ |
| Language | TypeScript | 5.3.3 |
| Database ORM | Prisma | 5.7.1 |
| Database | PostgreSQL | 14+ |
| Authentication | jsonwebtoken | 9.1.2 |
| HTTP Client | axios | 1.6.2 |
| CORS | cors | 2.8.5 |
| Config | dotenv | 16.3.1 |
| Dev Runtime | ts-node | 10.9.2 |
| Linting | ESLint | 8.56.0 |

### Project Structure

```
pathfinder-api/
├── src/
│   ├── index.ts                       # Express app initialization
│   ├── middleware/
│   │   ├── auth.ts                    # JWT validation & RBAC
│   │   └── errorHandler.ts            # Global error handling
│   ├── routes/
│   │   └── index.ts                   # API route definitions
│   ├── controllers/
│   │   ├── conversationController.ts  # Conversation operations
│   │   └── useCaseController.ts       # Use case operations
│   ├── services/
│   │   └── orchestratorService.ts     # Layer 4 communication
│   ├── types/
│   │   └── index.ts                   # TypeScript interfaces
│   ├── config/
│   │   └── (Configuration management)
│   └── db/
│       └── (Prisma client location)
├── prisma/
│   ├── schema.prisma                  # Database schema
│   └── migrations/                    # Database migrations
├── tsconfig.json
├── package.json
├── .env.example
└── README.md
```

### Middleware

#### Authentication Middleware (auth.ts)

**authMiddleware**
- Validates JWT tokens from AWS Lambda Authorizer
- Extracts Bearer token from Authorization header
- Verifies token signature with JWT_SECRET
- Validates issuer and audience
- Handles token expiration errors
- Attaches user data to `req.user`

**optionalAuthMiddleware**
- Validates JWT if present
- Doesn't require authentication
- Useful for semi-public endpoints

**roleMiddleware**
- Enforces role-based access control
- Returns 403 Forbidden for unauthorized roles
- Supports multiple allowed roles

**Type Extension:**
```typescript
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload
    }
  }
}
```

#### Error Handler Middleware (errorHandler.ts)

**ApiError Class**
```typescript
class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown
  ) {
    super(message)
  }
}
```

**errorHandler Function**
- Global error catching
- Standardized response format
- Development vs production error disclosure
- Consistent HTTP status codes

```typescript
// Error Response Format
{
  success: false,
  error: "Error message",
  details?: {} // Only in development
}
```

### Route Definitions

**Public Routes:**
```
GET /api/health                    Health check endpoint
```

**Protected Routes (authMiddleware required):**

**Conversation Endpoints:**
```
POST   /api/conversations                      Create conversation
GET    /api/conversations                      List conversations (paginated)
GET    /api/conversations/{conversationId}     Get specific conversation
POST   /api/conversations/message              Send message
POST   /api/conversations/stream               Stream message (SSE)
DELETE /api/conversations/{conversationId}     Delete conversation
```

**Use Case Endpoints:**
```
GET    /api/use-cases                          List accessible use cases
GET    /api/use-cases/{useCaseId}              Get specific use case
POST   /api/use-cases                          Create use case (admin)
PUT    /api/use-cases/{useCaseId}              Update use case (admin)
DELETE /api/use-cases/{useCaseId}              Delete use case (admin)
```

### Controllers

#### ConversationController

**createConversation()**
- Input: `{ useCaseId?: string, title?: string }`
- Creates new Conversation in database
- Associates with authenticated user
- Returns: Conversation object with empty messages array

**getConversation()**
- Input: conversationId (from URL params)
- Verifies user ownership
- Includes all messages in response
- Returns: Full Conversation with messages, or 403 Forbidden

**listConversations()**
- Input: limit, offset (query params, optional)
- Filters conversations by userId
- Includes message count but not full messages
- Returns: `{ conversations: [], total: number }`

**sendMessage()**
- Input: `{ conversationId?, useCaseId?, content }`
- Creates user Message record
- Calls OrchestratorService.sendMessage()
- Saves assistant response as Message
- Returns: ChatResponseDTO with assistant message

**streamMessage()**
- Input: `{ conversationId?, content }`
- Sets SSE headers (`text/event-stream`)
- Calls OrchestratorService.streamMessage()
- Yields data chunks as: `data: {content: "..."}\n\n`
- Sends completion signal: `data: {done: true}\n\n`
- Saves final message after stream completes

**deleteConversation()**
- Input: conversationId
- Verifies user ownership
- Cascades delete to messages
- Returns: `{ success: true }`

#### UseCaseController

**listUseCases()**
- Filters by user's brand, region, role
- Returns only accessible use cases
- Returns: Array of UseCase objects

**getUseCase()**
- Validates user access via permissions table
- Returns UseCase details or 403 Forbidden
- Returns: Full UseCase object

**createUseCase()** (Admin only)
- Creates new UseCase with initial permissions
- Sets up access control rules
- Returns: Created UseCase

**updateUseCase()** (Admin only)
- Updates existing UseCase
- Modifies permissions if needed
- Returns: Updated UseCase

**deleteUseCase()** (Admin only)
- Soft-delete or hard-delete implementation
- Updates conversations to remove useCaseId
- Returns: `{ success: true }`

### Services

#### OrchestratorService (services/orchestratorService.ts)

**Initialization:**
```typescript
class OrchestratorService {
  private client: AxiosInstance
  private baseUrl: string = process.env.ORCHESTRATOR_URL

  constructor() {
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 30000,
      headers: {
        'X-API-Key': process.env.ORCHESTRATOR_API_KEY
      }
    })
  }
}
```

**sendMessage(request: OrchestratorRequest): Promise<OrchestratorResponse>**
- Endpoint: `POST /api/orchestrator/chat`
- Sends message to Layer 4
- Waits for full response
- Returns: `{ jobId, status, response }`

**streamMessage(request): AsyncGenerator<string>**
- Endpoint: `POST /api/orchestrator/chat/stream`
- Streams response chunks
- Parses Server-Sent Events format
- Yields chunks as received
- Allows real-time updates to UI

**getJobStatus(jobId: string): Promise<OrchestratorResponse>**
- Endpoint: `GET /api/orchestrator/job/{jobId}`
- Checks processing job status
- Returns: Current status and partial results

**healthCheck(): Promise<boolean>**
- Endpoint: `GET /health`
- Verifies Layer 4 availability
- Returns: true/false

### Database Layer (Prisma + PostgreSQL)

#### Database Models

**User Model:**
```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String
  avatar        String?

  // Access control attributes
  brand         String   // VF
  region        String   // US, EU, APAC
  role          String   // user, admin

  conversations Conversation[]
  sessions      Session[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

**UseCase Model:**
```prisma
model UseCase {
  id              String   @id @default(cuid())
  title           String
  description     String
  icon            String   // Material icon name

  dataSources     String[] // JSON array of connected sources
  tools           String[] // JSON array of available tools

  // Access control
  allowedBrands   String[]
  allowedRoles    String[]
  allowedRegions  String[]

  conversations   Conversation[]
  permissions     UseCasePermission[]
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

**Conversation Model:**
```prisma
model Conversation {
  id        String   @id @default(cuid())

  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  useCaseId String?
  useCase   UseCase? @relation(fields: [useCaseId], references: [id], onDelete: SetNull)

  title     String   @default("New Conversation")
  messages  Message[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
  @@index([useCaseId])
}
```

**Message Model:**
```prisma
model Message {
  id              String   @id @default(cuid())

  conversationId  String
  conversation    Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  role            String   // "user" | "assistant"
  content         String

  streaming       Boolean  @default(false)
  orchestratorId  String?  // Reference to job ID
  metadata        String?  // JSON metadata

  createdAt       DateTime @default(now())

  @@index([conversationId])
}
```

**UseCasePermission Model:**
```prisma
model UseCasePermission {
  id          String   @id @default(cuid())

  useCaseId   String
  useCase     UseCase  @relation("UseCasePermissions", fields: [useCaseId], references: [id], onDelete: Cascade)

  brand       String?  // null = all brands
  role        String?  // null = all roles
  region      String?  // null = all regions
  canAccess   Boolean  @default(true)

  @@unique([useCaseId, brand, role, region])
}
```

**Session Model:**
```prisma
model Session {
  id        String   @id @default(cuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([token])
}
```

### TypeScript Type Definitions

```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

interface TokenPayload {
  userId: string
  email: string
  name: string
  brand: string
  region: string
  role: string
  iat: number
  exp: number
  iss: string
  aud: string
}

interface SendMessageRequest {
  conversationId?: string
  useCaseId?: string
  content: string
}

interface ChatMessage {
  id: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  streaming?: boolean
}

interface ConversationResponse {
  id: string
  userId: string
  useCaseId?: string
  title: string
  createdAt: string
  updatedAt: string
  messages: ChatMessage[]
}

interface UseCaseDTO {
  id: string
  title: string
  description: string
  icon: string
  dataSources: string[]
  tools: string[]
}

interface ChatResponseDTO {
  conversationId: string
  messageId: string
  content: string
  role: 'assistant'
  timestamp: string
}

interface OrchestratorRequest {
  conversationId: string
  userId: string
  useCaseId?: string
  message: string
  context: {
    brand: string
    region: string
    role: string
  }
}

interface OrchestratorResponse {
  jobId: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  response: string
  error?: string
}
```

### Environment Variables

```env
# Server
PORT=4000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/pathfinder

# JWT (from AWS Lambda Authorizer)
JWT_SECRET=your-secret-key
JWT_ISSUER=https://sso-provider.com
JWT_AUDIENCE=pathfinder-api

# Orchestrator Service (Layer 4)
ORCHESTRATOR_URL=http://localhost:8000
ORCHESTRATOR_API_KEY=api-key

# AWS (for Lambda deployment)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=key
AWS_SECRET_ACCESS_KEY=secret

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://pathfinder.example.com

# Logging
LOG_LEVEL=debug
```

### Running Locally

```bash
# Install dependencies
npm install

# Setup database
createdb pathfinder

# Install Prisma client
npm run build

# Run migrations
npx prisma migrate dev --name init

# Start development server
npm run dev
# Runs on http://localhost:4000
```

### Key Scripts

```bash
npm run dev           # Start development server
npm run build         # Compile TypeScript
npm run start         # Run compiled code
npm run lint          # ESLint check
npm run typecheck     # TypeScript verification
npx prisma studio    # Visual database explorer
npx prisma migrate   # Run database migrations
```

---

## Layer 4: Python FastAPI Orchestrator

### Overview
AI orchestration layer that routes messages to Bedrock agents, manages tool execution, and implements LangChain/LangGraph workflows.

### Purpose
- Route user queries to appropriate Bedrock agents
- Manage multi-step agentic workflows
- Execute tools and integrate external APIs
- Stream responses back to Layer 3
- Synthesize and return complete responses

### Expected Technologies

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Framework | FastAPI | REST API framework |
| Language | Python | 3.10+ |
| LLM | AWS Bedrock | Claude/Titan models |
| Workflow | LangChain/LangGraph | Agent orchestration |
| Streaming | Server-Sent Events | Real-time response streaming |
| Async | AsyncIO | Concurrent processing |
| Tools | Pydantic | Data validation |

### Request Format (from Layer 3)

```json
{
  "conversationId": "conv-123",
  "userId": "user-456",
  "useCaseId": "usecase-789",
  "message": "User query here",
  "context": {
    "brand": "VF",
    "region": "US",
    "role": "user"
  }
}
```

### Response Format

**Standard Response:**
```json
{
  "jobId": "job-uuid",
  "status": "completed",
  "response": "AI-generated response text"
}
```

**Streaming Response (SSE):**
```
data: {"content": "chunk1"}
data: {"content": "chunk2"}
data: {"content": "chunk3"}
...
data: {"done": true}
```

### API Endpoints

```
POST /api/orchestrator/chat           Send message (non-streaming)
POST /api/orchestrator/chat/stream    Send message (streaming)
GET  /api/orchestrator/job/{jobId}    Get job status
GET  /health                          Health check
```

### Architecture Components

#### Agent Routing
- Determine which agent handles the request based on use case
- Support multiple Bedrock models (Claude 3, Titan)
- Maintain conversation context for multi-turn interactions

#### Tool Management
- Define available tools/skills per use case
- Handle tool execution and error handling
- Return structured tool results to agents

#### Response Streaming
- Chunk response generation in real-time
- Send SSE chunks as they're generated
- Handle connection timeouts gracefully

#### State Management
- Track job status during processing
- Persist conversation context
- Enable job status polling

---

## Integration & Data Flows

### Message Processing Flow

```
Frontend (Layer 1)
  ↓
POST /api/conversations/message
  ↓
API Gateway (Layer 2)
  ├─ Validate JWT token
  ├─ Extract user claims
  └─ Forward to Layer 3
  ↓
Pathfinder API (Layer 3)
  ├─ Auth Middleware validates JWT
  ├─ ConversationController.sendMessage()
  ├─ Create Message record (user message)
  ├─ Call OrchestratorService.sendMessage()
  └─ Save assistant response
  ↓
Orchestrator (Layer 4)
  ├─ Route to Bedrock agent
  ├─ Execute tools/APIs as needed
  ├─ Generate response
  └─ Return to Layer 3
  ↓
Pathfinder API (Layer 3)
  └─ Return ChatResponseDTO
  ↓
Frontend (Layer 1)
  └─ Display in conversation
```

### Server-Sent Events (SSE) Streaming Flow

```
Frontend                API               Orchestrator
   │                    │                      │
   │─ POST /stream─────→│                      │
   │                    │─ streamMessage()────→│
   │                    │                      │
   │ [SSE headers set]  │                  [Generating]
   │                    │                      │
   │←─ data: {content}──│←─ chunk 1──────────│
   │←─ data: {content}──│←─ chunk 2──────────│
   │←─ data: {content}──│←─ chunk 3──────────│
   │←─ data: {done:true}│←─ done signal────│
   │                    │                      │
```

### Database Query Flow

```
Frontend HTTP Request
    ↓
Express Route Handler
    ↓
Controller Method
    ↓
Prisma Query (Type-safe ORM)
    ↓
PostgreSQL Database
    ↓
Response Chain (back up)
    ↓
JSON Response to Client
```

### Authentication Flow

```
Frontend
  ├─ User receives JWT from SSO provider
  └─ Stores in localStorage
    ↓
API Request
  ├─ Reads JWT from localStorage
  └─ Attaches to Authorization header
    ↓
API Gateway (Layer 2)
  ├─ Extracts JWT from header
  └─ Validates with Lambda Authorizer
    ↓
Lambda Authorizer
  ├─ Verifies signature with public key
  ├─ Validates iss and aud claims
  └─ Returns authorization context
    ↓
Express API (Layer 3)
  ├─ Auth Middleware verifies JWT
  └─ Attaches user data to req.user
    ↓
Controller
  └─ Uses req.user for authorization checks
```

---

## Security Implementation

### Authentication

**JWT Validation (Layer 2 → 3)**
- Token signature verification with JWT_SECRET
- Issuer validation (sso-provider.com)
- Audience validation (pathfinder-api)
- Token expiration checking
- Bearer token extraction from Authorization header

**Token Storage (Frontend)**
- localStorage (with clear security implications)
- Sent with every API request
- Cleared on logout

### Authorization

**Data Ownership**
- Conversations tied to userId
- User can only access own conversations
- 403 Forbidden for unauthorized access

**Brand/Region/Role-based Access Control**
- Use cases filtered by user's brand
- Use case filtered by user's region
- API endpoints filtered by user's role
- Admin-only endpoints with roleMiddleware

### Data Protection

**SQL Injection Prevention**
- Prisma ORM with parameterized queries
- No raw SQL construction

**Cross-Site Scripting (XSS) Prevention**
- TypeScript strict mode
- React escapes JSX expressions
- No dangerouslySetInnerHTML usage

**Cross-Origin Resource Sharing (CORS)**
- Configured allowed origins
- Credentials mode managed
- Preflight handling

**Error Message Sanitization**
- Development: Full error details
- Production: Generic error messages
- No stack traces exposed to clients

### Secrets Management

**Stored in Environment Variables:**
- `JWT_SECRET` - JWT signing key
- `ORCHESTRATOR_API_KEY` - Layer 4 authentication
- `DATABASE_URL` - Database credentials
- `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` - AWS credentials

**Never Committed:**
- `.env` files in .gitignore
- Use `.env.example` as template
- Rotate secrets regularly

---

## Build & Deployment

### Frontend (Next.js)

**Development:**
```bash
npm run dev
# Runs on http://localhost:3000
# Hot reload on file changes
```

**Production Build:**
```bash
npm run build          # TypeScript compilation
npm run start          # Production server
```

**Output:**
- `.next/` directory with optimized bundle
- Static assets in `public/`
- Ready for Vercel, Netlify, or self-hosted

**Environment:**
- `NEXT_PUBLIC_API_BASE_URL` must be set

### Backend (Express)

**Development:**
```bash
npm run dev
# Runs on http://localhost:4000
# Auto-reload with ts-node
```

**Production Build:**
```bash
npm run build          # Compile TypeScript to dist/
npm run start          # Run compiled JS
```

**Output:**
- `dist/` directory with compiled JavaScript
- Ready for Node.js server, AWS Lambda, Docker

**Environment:**
- All `.env` variables required
- DATABASE_URL must be valid PostgreSQL connection

### Database (PostgreSQL + Prisma)

**Initial Setup:**
```bash
createdb pathfinder                          # Create database
npx prisma migrate dev --name init          # Run migrations
```

**Migrations:**
```bash
npx prisma migrate dev                      # Create & apply new migration
npx prisma migrate deploy                   # Deploy existing migrations
npx prisma studio                           # Visual editor
```

**Schema:**
- `prisma/schema.prisma` - Single source of truth
- Prisma generates TypeScript types
- Auto-generated migrations

### Docker Deployment

**Frontend (Next.js) in Docker:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Backend (Express) in Docker:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 4000
CMD ["npm", "start"]
```

---

## Development Patterns & Best Practices

### 1. Service Layer Pattern

**Usage:**
- Controllers delegate business logic to services
- Services handle external API calls
- Services are testable and reusable
- Promotes separation of concerns

**Example:**
```typescript
// In controller
const response = await orchestratorService.sendMessage(request)

// In service
async sendMessage(request) {
  // HTTP call, error handling, response parsing
}
```

### 2. Middleware Chain Pattern

**Express Middleware Stack:**
```
Request
  ↓
CORS Middleware
  ↓
Auth Middleware (validate JWT)
  ↓
Route Handler
  ↓
Error Handler (catch all errors)
  ↓
Response
```

### 3. Repository/ORM Pattern (Prisma)

**Benefits:**
- Type-safe database queries
- Automatic relationship loading
- Migration management
- Generated queries from schema

**Example:**
```typescript
const conversation = await prisma.conversation.findUniqueOrThrow({
  where: { id: conversationId },
  include: { messages: true }
})
```

### 4. Context/Provider Pattern (React Frontend)

**Benefits:**
- Global state without prop drilling
- Clean component interfaces
- Centralized state logic
- Easy to test with mocked providers

**Example:**
```typescript
<ThemeProvider>
  <ChatProvider>
    <App />
  </ChatProvider>
</ThemeProvider>
```

### 5. Streaming Architecture

**Advantages:**
- Real-time feedback to user
- Lower latency perception
- Reduced memory usage for large responses
- Better user experience

**Implementation:**
- Frontend: Fetch API with async generator
- Backend: Express SSE response
- Layer 4: Stream chunks as generated

### 6. Error Boundary Pattern

**Layers of Error Handling:**
1. Try-catch in controller methods
2. Error handler middleware (Express)
3. Client-side error boundaries (React)
4. User-facing error messages

---

## Communication Protocols

### Frontend ↔ API Gateway ↔ API

**Protocol:** HTTPS (HTTP in development)
**Format:** JSON request/response
**Authentication:** Bearer token in Authorization header
**Special Cases:**
- SSE for streaming (Content-Type: text/event-stream)
- CORS for cross-origin requests
- 401 redirects to login

**Example Headers:**
```
GET /api/conversations HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
```

### API ↔ Orchestrator

**Protocol:** HTTPS (HTTP in development)
**Format:** JSON request/response
**Authentication:** X-API-Key header
**Timeout:** 30 seconds
**Special Cases:**
- SSE for streaming responses
- Async job tracking

**Example Headers:**
```
POST /api/orchestrator/chat HTTP/1.1
X-API-Key: api-key-here
Content-Type: application/json
```

### API ↔ PostgreSQL Database

**Protocol:** PostgreSQL TCP (port 5432)
**Format:** SQL via Prisma ORM
**Authentication:** Connection string with username/password
**Features:**
- Connection pooling
- Transaction support
- Relationship management

**Connection String:**
```
postgresql://user:password@localhost:5432/pathfinder?schema=public
```

---

## Technology Summary Matrix

| Aspect | Layer 1 | Layer 2 | Layer 3 | Layer 4 |
|--------|---------|---------|---------|---------|
| **Type** | Frontend | Gateway | Backend | AI Service |
| **Runtime** | Node.js 18+ | AWS Lambda | Node.js 18+ | Python 3.10+ |
| **Framework** | Next.js 14 | API Gateway | Express.js | FastAPI |
| **Language** | TypeScript | N/A | TypeScript | Python |
| **Database** | Browser Storage | N/A | PostgreSQL | Session/Cache |
| **Authentication** | localStorage + JWT | Lambda Authorizer | JWT Middleware | API Key |
| **HTTP** | Fetch API | Native | Express | axios/httpx |
| **Streaming** | Fetch + AsyncGen | Passthrough | Express SSE | FastAPI SSE |
| **State** | React Context | N/A | Prisma + DB | App state |
| **Styling** | Tailwind CSS | N/A | N/A | N/A |
| **Testing** | Jest/Vitest | Terraform | Jest/Supertest | pytest |
| **Deployment** | Vercel/Netlify | AWS Console | Node/Lambda | Docker/EC2 |
| **Monitoring** | Browser DevTools | CloudWatch | CloudWatch | CloudWatch |
| **Logging** | Console | CloudWatch | Winston/Pino | Python logging |

---

## Project Statistics

- **Frontend Components:** 4 (Sidebar, Header, SearchBar, UseCaseCard)
- **Custom React Hooks:** 3 (useTheme, useChat, useLocalStorage)
- **React Contexts:** 2 (ThemeContext, ChatContext)
- **Frontend Services:** 2 (api, chatService)
- **Backend Controllers:** 2 (ConversationController, UseCaseController)
- **Express Middleware:** 2 (authMiddleware, errorHandler)
- **Database Models:** 6 (User, UseCase, Conversation, Message, UseCasePermission, Session)
- **API Routes:** 12 total (1 public health check, 11 protected)
- **TypeScript Interfaces:** 10+ shared types
- **Predefined Use Cases:** 6 AI assistance categories
- **Tailwind Colors:** 6 custom theme colors
- **Environment Variables:** 15+ configuration options

---

## File Structure Reference

### Frontend Source Files
```
pathfinder-ui/
├── app/layout.tsx
├── app/page.tsx
├── app/providers.tsx
├── app/globals.css
├── src/components/
├── src/services/
├── src/context/
├── src/hooks/
├── src/types/
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

### Backend Source Files
```
pathfinder-api/
├── src/index.ts
├── src/middleware/
├── src/routes/
├── src/controllers/
├── src/services/
├── src/types/
├── prisma/schema.prisma
├── tsconfig.json
└── package.json
```

### Configuration Files
```
pathfinder/
├── ARCHITECTURE_SUMMARY.md
├── QUICK_START.md
└── TECHNOLOGY_STACK.md (this file)
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Quick Start

**1. Frontend Setup:**
```bash
cd pathfinder-ui
npm install
npm run dev
# http://localhost:3000
```

**2. Backend Setup:**
```bash
cd pathfinder-api
npm install
createdb pathfinder
npm run build
npx prisma migrate dev --name init
npm run dev
# http://localhost:4000
```

**3. Environment Setup:**
```bash
# Create .env.local in pathfinder-ui/
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api

# Create .env in pathfinder-api/
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/pathfinder
JWT_SECRET=dev-secret-key
JWT_ISSUER=https://sso-provider.com
JWT_AUDIENCE=pathfinder-api
ORCHESTRATOR_URL=http://localhost:8000
ORCHESTRATOR_API_KEY=dev-api-key
```

### Next Steps
1. Implement Layer 4 (Python FastAPI Orchestrator)
2. Configure AWS API Gateway and Lambda Authorizer
3. Set up PostgreSQL database in production
4. Deploy frontend to Vercel or similar
5. Deploy backend to AWS Lambda or EC2
6. Configure CI/CD pipelines

---

## Additional Resources

- Next.js Documentation: https://nextjs.org/docs
- Express.js Guide: https://expressjs.com/
- Prisma Documentation: https://www.prisma.io/docs
- TypeScript Handbook: https://www.typescriptlang.org/docs
- AWS API Gateway: https://docs.aws.amazon.com/apigateway
- Tailwind CSS: https://tailwindcss.com/docs
- FastAPI Documentation: https://fastapi.tiangolo.com
- AWS Bedrock: https://docs.aws.amazon.com/bedrock

---

**Last Updated:** 2025-11-25
**Project Status:** Layers 1-3 Complete, Layer 4 Architecture Defined
