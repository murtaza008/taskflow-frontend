# Task Manager - Frontend

React + Vite frontend application for Task Manager.

## Tech Stack
- React 19
- Vite
- React Router
- TanStack Query
- Axios
- Tailwind CSS
- Lucide Icons

## Environment Variables

Create a `.env` file in the frontend directory with the following variable:

```
VITE_API_URL=https://your-backend-url.vercel.app/api
```

**Important**: For local development, use:
```
VITE_API_URL=http://localhost:3000/api
```

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Vercel Deployment

### Step 1: Push to GitHub
1. Initialize git repository (if not already done)
2. Push frontend folder to GitHub repository

### Step 2: Deploy to Vercel
1. Go to [Vercel Dashboard](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository (frontend folder)
4. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: `./frontend` (if deploying from monorepo) or leave empty if separate repo
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
5. Add Environment Variable:
   - `VITE_API_URL`: Your backend Vercel URL + `/api` (e.g., `https://your-backend.vercel.app/api`)
6. Click "Deploy"

### Step 3: Update Backend CORS
After frontend deployment, update your backend's `FRONTEND_URL` environment variable in Vercel to your frontend URL:
```
FRONTEND_URL=https://your-frontend.vercel.app
```

## Build

```bash
npm run build
```

The build output will be in the `dist` directory.

## Project Structure

```
src/
├── components/     # Reusable components
├── contexts/       # React contexts (AuthContext)
├── hooks/          # Custom hooks
├── pages/          # Page components
├── services/       # API services
└── utils/          # Utility functions
```

## Notes
- All API calls are made through `src/services/api.js`
- Authentication state is managed via `AuthContext`
- Protected routes use `ProtectedRoute` component
- The app uses React Query for data fetching and caching
