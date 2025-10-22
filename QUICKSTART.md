# Quick Start Guide

## First Time Setup

1. **Install all dependencies** (from the root directory):
```bash
npm run install-all
```

Or install manually:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Running the Application

You need to run **two servers** - backend and frontend.

### Option 1: Using Two Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Server will start at `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Server will start at `http://localhost:3000` and open in your browser automatically.

### Option 2: Using npm scripts

**Terminal 1:**
```bash
npm run backend
```

**Terminal 2:**
```bash
npm run frontend
```

## First Test

1. Open `http://localhost:3000` in your browser
2. Enter a URL like: `https://www.github.com`
3. Click the **Peek** button
4. View your SEO analysis results!

## Troubleshooting

### Port Already in Use

If you see "Port 3000 is already in use":
```bash
# Kill the process on Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Then restart the frontend
cd frontend
npm start
```

### Backend Connection Error

Make sure the backend is running on port 3001:
```bash
cd backend
npm start
```

### Dependencies Missing

If you see module errors, reinstall dependencies:
```bash
cd backend
npm install

cd ../frontend
npm install
```

## Development Mode

For auto-reload during development:

**Backend:**
```bash
cd backend
npm run dev
```
(Requires nodemon - install with `npm install -g nodemon`)

**Frontend:**
```bash
cd frontend
npm start
```
(Already has hot-reload by default)

## What to Try

Test these URLs to see different SEO scores:
- `https://www.github.com` - Well-optimized site
- `https://twitter.com` - Good social meta tags
- `https://example.com` - Basic site with minimal SEO
- Any website you want to analyze!

Happy SEO analyzing!
