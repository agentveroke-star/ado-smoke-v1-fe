# ADO Smoke Test - Frontend

This is the frontend application for the ADO Smoke Test project. It's a React application built with TypeScript and Vite that demonstrates a complete development pipeline by fetching data from a backend API.

## Prerequisites

- Node.js 18+ and npm
- Backend server running on port 3001 (see backend README)

## Getting Started

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Configure Environment

Create a \`.env\` file in the root directory (if not already present):

\`\`\`env
VITE_API_BASE_URL=http://localhost:3001
\`\`\`

### 3. Start the Development Server

\`\`\`bash
npm run dev
\`\`\`

The application will be available at [http://localhost:3000](http://localhost:3000).

### 4. Build for Production

\`\`\`bash
npm run build
\`\`\`

The built files will be in the \`dist/\` directory.

### 5. Preview Production Build

\`\`\`bash
npm run preview
\`\`\`

## Project Structure

\`\`\`
web/
├── src/
│   ├── components/     # React components
│   ├── hooks/         # Custom React hooks
│   ├── services/      # API service layer
│   ├── styles/        # Global styles
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Main App component
│   ├── main.tsx       # Application entry point
│   └── index.css      # Global CSS
├── public/            # Static assets
├── index.html         # HTML template
└── vite.config.ts     # Vite configuration
\`\`\`

## API Integration

The frontend communicates with the backend API at \`http://localhost:3001\`:

- **GET /api/hello**: Returns a hello message and service name
- **GET /api/health**: Returns health status (optional)

## Features

1. **Real-time API Integration**: Fetches data from the backend API
2. **Auto-refresh**: Automatically refreshes data every 30 seconds
3. **Error Handling**: Comprehensive error states and retry mechanisms
4. **Responsive Design**: Works on desktop and mobile devices
5. **Accessibility**: Keyboard navigation and screen reader support
6. **Loading States**: Clear loading indicators during API calls
7. **Status Indicators**: Visual feedback for connection status

## Development

### Available Scripts

- \`npm run dev\`: Start development server
- \`npm run build\`: Build for production
- \`npm run preview\`: Preview production build
- \`npm run lint\`: Run Oxlint
- \`npm run type-check\`: TypeScript type checking

### Key Components

- **HelloPage**: Main component that displays API data
- **useHello**: Custom hook for fetching and managing hello data
- **apiService**: Service layer for API communication

## Testing

1. **Manual Testing**:
   - Start the backend server first (port 3001)
   - Start the frontend (port 3000)
   - Navigate to http://localhost:3000
   - Verify the API data is displayed correctly
   - Test error states by stopping the backend

2. **Integration Points**:
   - Backend API connectivity
   - CORS configuration
   - Error handling and recovery
   - Auto-refresh functionality

## Deployment Notes

- The application expects the backend to be available at the URL specified in \`VITE_API_BASE_URL\`
- CORS must be configured on the backend to allow the frontend origin
- Environment variables are prefixed with \`VITE_\` for Vite to expose them to the client

## Troubleshooting

### Backend Connection Issues

1. **Error: "Failed to fetch hello message"**
   - Verify the backend server is running on port 3001
   - Check CORS configuration on the backend
   - Ensure no firewall is blocking the connection

2. **CORS Errors**
   - Backend must have CORS configured to allow requests from the frontend origin
   - Default backend configuration allows localhost:3000

3. **Environment Variables**
   - Make sure \`.env\` file exists with \`VITE_API_BASE_URL\` set
   - Restart the development server after changing environment variables

## Security Considerations

- API keys and secrets should never be exposed in client-side code
- All sensitive configuration should be handled through environment variables
- Implement proper error handling to avoid exposing stack traces
- Use HTTPS in production environments

## License

This project is part of the ADO Smoke Test pipeline verification tool.
