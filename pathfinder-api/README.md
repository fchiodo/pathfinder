# Pathfinder API (Layer 3)

## Overview

The Pathfinder API is a Node.js/TypeScript Express server that serves as Layer 3 of the 4-layer Pathfinder architecture. It provides:

- **Conversation Management**: Create, retrieve, and manage chat conversations
- **Use Case Management**: Access control and filtering of AI assistant use cases
- **JWT Authentication**: Integration with AWS Lambda Authorizer (Layer 2)
- **Orchestrator Integration**: Communication with Layer 4 (Python FastAPI orchestrator)
- **Server-Sent Events (SSE)**: Real-time streaming responses to the client
- **Access Control**: Role-based and region-based access control (RBAC)

## Architecture

```
Frontend (Layer 1)
        ↓
API Gateway + WAF + JWT Authorizer (Layer 2)
        ↓
Pathfinder API (Layer 3) ← You are here
        ↓
Orchestrator + Bedrock Agents (Layer 4)
        ↓
External Services (AWS, APIs, Databases)
```

## Project Structure

```
src/
├── index.ts                 # Main application entry point
├── middleware/
│   ├── auth.ts             # JWT authentication middleware
│   └── errorHandler.ts     # Global error handling
├── routes/
│   └── index.ts            # API route definitions
├── controllers/
│   ├── conversationController.ts
│   └── useCaseController.ts
├── services/
│   └── orchestratorService.ts
├── types/
│   └── index.ts            # TypeScript type definitions
└── db/
    └── (Prisma database client)
prisma/
├── schema.prisma           # Database schema
└── migrations/
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure database
# Edit .env with your PostgreSQL connection string
# DATABASE_URL="postgresql://user:password@localhost:5432/pathfinder"

# Generate Prisma client
npm run build

# Run database migrations (when schema is ready)
# npx prisma migrate dev --name init
```

### Running Locally

```bash
# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm run start

# Type checking
npm run typecheck

# Linting
npm run lint
```

The API will be available at `http://localhost:4000`

## API Endpoints

### Health Check

```
GET /api/health
```

### Conversations

**Create Conversation**
```
POST /api/conversations
Headers: Authorization: Bearer <token>
Body: {
  "useCaseId": "optional-use-case-id",
  "title": "optional-title"
}
```

**Send Message**
```
POST /api/conversations/message
Headers: Authorization: Bearer <token>
Body: {
  "conversationId": "optional-existing-id",
  "useCaseId": "optional-use-case-id",
  "content": "What is VF's brand strategy?"
}
```

**Stream Message (SSE)**
```
POST /api/conversations/stream
Headers: Authorization: Bearer <token>
Body: {
  "conversationId": "optional",
  "content": "message"
}
Response: Server-Sent Events stream
```

**Get Conversation**
```
GET /api/conversations/{conversationId}
Headers: Authorization: Bearer <token>
```

**List Conversations**
```
GET /api/conversations?limit=10&offset=0
Headers: Authorization: Bearer <token>
```

**Delete Conversation**
```
DELETE /api/conversations/{conversationId}
Headers: Authorization: Bearer <token>
```

### Use Cases

**List Use Cases**
```
GET /api/use-cases
Headers: Authorization: Bearer <token>
Response: Filtered by user's brand, region, and role
```

**Get Use Case**
```
GET /api/use-cases/{useCaseId}
Headers: Authorization: Bearer <token>
```

**Create Use Case (Admin)**
```
POST /api/use-cases
Headers: Authorization: Bearer <token>
Body: {
  "title": "Web & Intranet Search",
  "description": "...",
  "icon": "search",
  "dataSources": ["Web/Internet"],
  "tools": ["Perplexity"],
  "allowedBrands": ["VF"],
  "allowedRoles": ["user", "admin"],
  "allowedRegions": ["US", "EU"]
}
```

**Update Use Case (Admin)**
```
PUT /api/use-cases/{useCaseId}
Headers: Authorization: Bearer <token>
Body: { /* fields to update */ }
```

**Delete Use Case (Admin)**
```
DELETE /api/use-cases/{useCaseId}
Headers: Authorization: Bearer <token>
```

## Authentication

### JWT Token Structure

Tokens are issued by AWS Lambda Authorizer (Layer 2) and should contain:

```json
{
  "userId": "user-123",
  "email": "user@example.com",
  "name": "John Doe",
  "brand": "VF",
  "region": "US",
  "role": "user|admin",
  "iat": 1234567890,
  "exp": 1234571490,
  "iss": "https://sso-provider.com",
  "aud": "pathfinder-api"
}
```

### Token Validation

Set environment variables for token validation:

```env
JWT_SECRET=your-secret-key
JWT_ISSUER=https://your-sso-provider.com
JWT_AUDIENCE=pathfinder-api
```

In production with AWS Cognito/OAuth, the middleware should validate tokens against the SSO provider's public keys.

## Database Schema

The Prisma schema defines:

- **User**: SSO users with brand/region/role attributes
- **UseCase**: AI assistant configurations with access controls
- **Conversation**: Chat sessions (one per user per use case)
- **Message**: Individual messages in conversations
- **UseCasePermission**: Granular access control rules
- **Session**: Active user sessions

See `prisma/schema.prisma` for full schema.

## Integration with Layer 4 (Orchestrator)

### Sending Messages to Orchestrator

```typescript
const response = await orchestratorService.sendMessage({
  conversationId: 'conv-123',
  userId: 'user-456',
  useCaseId: 'usecase-789',
  message: 'What are the Q3 sales targets?',
  context: {
    brand: 'VF',
    region: 'US',
    role: 'user'
  }
});
```

### Streaming Responses

```typescript
for await (const chunk of orchestratorService.streamMessage(request)) {
  // Send chunk to client via SSE
  res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`);
}
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Server
PORT=4000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/pathfinder

# JWT (Layer 2)
JWT_SECRET=your-secret-key
JWT_ISSUER=https://sso-provider.com
JWT_AUDIENCE=pathfinder-api

# Orchestrator (Layer 4)
ORCHESTRATOR_URL=http://localhost:8000
ORCHESTRATOR_API_KEY=api-key

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://pathfinder.example.com

# Logging
LOG_LEVEL=debug
```

## Deployment

### AWS Lambda

For serverless deployment:

```bash
npm run build
# Deploy dist/ folder to AWS Lambda
# Set environment variables in Lambda configuration
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 4000
CMD ["npm", "start"]
```

## Error Handling

The API uses a consistent error response format:

```json
{
  "success": false,
  "error": "Error message",
  "details": {}  // Only in development
}
```

## Security Considerations

1. **JWT Validation**: All protected routes require valid JWT from Layer 2
2. **RBAC**: Use case access is controlled by brand, region, and role
3. **Data Ownership**: Users can only access their own conversations
4. **CORS**: Only allows specified origins
5. **Input Validation**: All request bodies are validated

## Monitoring & Logging

- Request logging in development mode
- Error logging to console (configure for production)
- Response times and status codes logged

## Next Steps

1. Set up PostgreSQL database
2. Run Prisma migrations: `npx prisma migrate dev`
3. Configure JWT_SECRET and other environment variables
4. Start the Orchestrator (Layer 4) service
5. Connect from the frontend (Layer 1)

## Support

For issues or questions, refer to the project documentation or contact the development team.
