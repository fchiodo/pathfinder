# Pathfinder UI - Next.js Frontend

Modern AI gateway frontend built with Next.js, React, and TypeScript.

## Features

✅ **Dark/Light Theme** - Dynamic theme switching with localStorage persistence
✅ **Component Architecture** - Modular, reusable components
✅ **Type Safety** - Full TypeScript support
✅ **Responsive Design** - Works on desktop and mobile
✅ **Context API** - Global state management for themes and chat
✅ **API Integration** - Service layer with JWT authentication
✅ **SSE Streaming** - Real-time message streaming support

## Project Structure

```
src/
├── components/        # Reusable React components
│   ├── Sidebar.tsx    # Navigation and conversation history
│   ├── Header.tsx     # Header with theme toggle
│   ├── SearchBar.tsx  # Message input
│   └── UseCaseCard.tsx # Use case card component
├── context/          # React context providers
│   ├── ThemeContext.tsx
│   └── ChatContext.tsx
├── hooks/            # Custom hooks
│   ├── useTheme.ts
│   ├── useChat.ts
│   └── useLocalStorage.ts
├── services/         # API client and service layer
│   ├── api.ts        # HTTP client with JWT support
│   └── chatService.ts # Chat operations
├── types/           # TypeScript interfaces
│   └── index.ts
├── styles/          # Global styles with CSS variables
│   └── globals.css
└── utils/           # Utility functions
    └── useCases.ts  # Default use cases

app/
├── layout.tsx       # Root layout with providers
└── page.tsx         # Main page component
```

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

## Running

### Development
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

## Architecture

### Theme System
- CSS variables for dynamic theming
- Light mode: #004C97 primary, #45FFB4 accent
- Dark mode: #45FFB4 primary, #004C97 accent
- Persistent theme preference in localStorage

### State Management
- **ThemeContext**: Global theme state
- **ChatContext**: Conversation and message state
- Local component state for UI interactions

### API Integration
- **ApiClient**: HTTP client with JWT bearer token support
- **ChatService**: Abstracts API endpoints for chat operations
- Automatic 401 redirect on auth failures
- SSE streaming for real-time responses

### Components
- **Sidebar**: Navigation, conversation history, pinned items
- **Header**: Title, theme toggle, settings
- **SearchBar**: Expandable input with send button
- **UseCaseCard**: Display use case with data sources and tools

## Key Technologies

| Technology | Purpose |
|-----------|---------|
| Next.js 14 | React framework with SSR |
| React 18 | UI library |
| TypeScript 5 | Type safety |
| CSS Modules | Component scoped styles |
| Fetch API | HTTP requests |

## API Integration

### Base URL
- Development: `http://localhost:4000/api`
- Configurable via `NEXT_PUBLIC_API_BASE_URL`

### Authentication
- JWT Bearer token in Authorization header
- Token stored in localStorage
- Automatic token injection on all requests
- 401 redirects to login

### Endpoints Used
- `GET /health` - Health check
- `GET /use-cases` - List use cases
- `POST /conversations` - Create conversation
- `POST /conversations/message` - Send message
- `POST /conversations/stream` - Stream response (SSE)

## Development Tips

### Adding Components
1. Create component in `src/components/`
2. Add corresponding `.module.css` file
3. Export from `src/components/index.ts`

### Adding Hooks
1. Create hook in `src/hooks/`
2. Use context if needed
3. Export from `src/hooks/index.ts`

### Adding Styles
- Use CSS modules for component styles
- Use CSS variables for theming
- Keep styles scoped to components

### Error Handling
- API errors are logged to console
- 401 errors redirect to login
- UI shows loading states during async operations

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance
- CSS variables for instant theme switching
- Event delegation for message handling
- Lazy loading for use cases
- Optimized re-renders with context

## Testing
Not yet implemented. Recommended testing frameworks:
- Jest for unit tests
- React Testing Library for component tests
- Cypress for E2E tests

## Troubleshooting

### Blank page after build
- Check that Next.js build completed without errors
- Verify `_next` folder exists in `.next/`

### Theme not persisting
- Ensure localStorage is enabled
- Check browser console for errors

### API calls failing
- Verify `NEXT_PUBLIC_API_BASE_URL` is correct
- Check backend is running on configured port
- Verify JWT token is valid (no 401 in console)

## Contributing
1. Keep components small and focused
2. Use TypeScript for all new code
3. Follow existing code style
4. Test components locally before committing

## License
Proprietary - VF Corporation
