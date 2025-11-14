# Task Manager Frontend

A modern task management application built with React, Vite, and Tailwind CSS.

## Features

- User authentication (Register/Login)
- Task CRUD operations
- Task filtering and sorting
- Priority levels (High, Medium, Low)
- Due date tracking
- Task completion status
- Responsive design
- Modern UI with animations

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **TanStack Query** - Data fetching
- **Sonner** - Toast notifications
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:3000/api
```

3. Start the development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/            # Base UI components (shadcn/ui style)
│   ├── TaskCard.jsx
│   ├── TaskDialog.jsx
│   ├── TaskStats.jsx
│   └── ProtectedRoute.jsx
├── contexts/           # React contexts
│   └── AuthContext.jsx
├── hooks/              # Custom React hooks
│   └── useTasks.js
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
├── services/           # API services
│   └── api.js
├── utils/              # Utility functions
│   └── cn.js
├── App.jsx
├── main.jsx
└── index.css
```

## API Integration

The frontend connects to the backend API at the URL specified in `VITE_API_URL`.

### Endpoints Used:
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `GET /api/user/me` - Get current user
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/password` - Change password
- `GET /api/tasks/gp` - Get all tasks
- `POST /api/tasks/gp` - Create task
- `GET /api/tasks/:id/gp` - Get task by ID
- `PUT /api/tasks/:id/gp` - Update task
- `DELETE /api/tasks/:id/gp` - Delete task

## Build

To build for production:
```bash
npm run build
```

The build output will be in the `dist` directory.
