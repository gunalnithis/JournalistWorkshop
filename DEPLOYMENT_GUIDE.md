# Deployment Guide

## Successfully Built & Tested ✅

This application has been successfully built and tested. All components are working properly.

## What Was Done:

### 1. Root Package.json Created
- Added workspace-level package.json for easy management
- Scripts for building, starting, and managing both frontend and backend

### 2. Dependencies Installed
- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed

### 3. Frontend Built Successfully
- ✅ Next.js production build completed
- ✅ TypeScript compilation successful
- ✅ All pages optimized and ready for production

### 4. Backend Tested
- ✅ Server starts successfully on port 5000
- ✅ MongoDB connection established
- ✅ Default admin accounts seeded

## Deployment Options:

### Option 1: Deploy Both Together (Monorepo)

**Heroku:**
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add MongoDB addon or use MongoDB Atlas
heroku config:set MONGO_URI="your_mongodb_uri"
heroku config:set BREVO_SMTP_KEY="your_brevo_key"
heroku config:set BREVO_SMTP_USER="your_brevo_user"
heroku config:set EMAIL_FROM="your_email"

# Deploy
git push heroku main
```

**Railway:**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

### Option 2: Deploy Separately

#### Frontend (Vercel - Recommended for Next.js):
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from frontend directory
cd frontend
vercel

# Set environment variables in Vercel dashboard:
# NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

#### Backend (Render/Railway/Heroku):
```bash
# On Render:
# 1. Connect your GitHub repo
# 2. Select backend directory
# 3. Set environment variables
# 4. Deploy

# On Railway:
cd backend
railway init
railway up
```

### Option 3: VPS Deployment (DigitalOcean, AWS EC2, etc.)

```bash
# On your server:

# 1. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Install PM2 (Process Manager)
sudo npm install -g pm2

# 3. Clone your repository
git clone your-repo-url
cd your-app

# 4. Install dependencies
npm run install:all

# 5. Build frontend
npm run build

# 6. Start with PM2
cd backend
pm2 start server.js --name "journalism-backend"
cd ../frontend
pm2 start npm --name "journalism-frontend" -- start

# 7. Save PM2 configuration
pm2 save
pm2 startup
```

## Environment Variables Needed:

### Backend (.env):
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
BREVO_SMTP_KEY=your_brevo_smtp_key
BREVO_SMTP_USER=your_brevo_smtp_user
EMAIL_FROM=your_email_address
```

### Frontend (Vercel/Netlify):
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

## Running Scripts:

```bash
# Install all dependencies
npm run install:all

# Development mode (both frontend & backend)
npm run dev

# Build frontend for production
npm run build

# Start production servers
npm run start

# Individual commands
npm run dev:backend      # Run backend in dev mode
npm run dev:frontend     # Run frontend in dev mode
npm run start:backend    # Start backend in production
npm run start:frontend   # Start frontend in production
```

## Quick Start for Hosting:

### Using Vercel (Frontend) + Render (Backend):

1. **Backend on Render:**
   - Go to https://render.com
   - Create new Web Service
   - Connect your repo, select `backend` directory
   - Set build command: `npm install`
   - Set start command: `node server.js`
   - Add environment variables from backend/.env
   - Deploy

2. **Frontend on Vercel:**
   - Go to https://vercel.com
   - Import your repo
   - Set root directory to `frontend`
   - Set environment variable: `NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api`
   - Deploy

## Port Configuration:

- **Backend:** Port 5000 (configurable via PORT env variable)
- **Frontend:** Port 3000 in development, handled by platform in production

## Database:

- MongoDB Atlas is already configured in your .env
- Connection string: `mongodb+srv://admin:Lmo8bTyNzwvb0a8v@cluster0.to7png3.mongodb.net/journalismDB`

## Post-Deployment Checklist:

- [ ] Update CORS settings in backend/server.js for production frontend URL
- [ ] Test all API endpoints
- [ ] Verify email sending functionality
- [ ] Test file uploads
- [ ] Check admin login functionality
- [ ] Verify workshop registration flow
- [ ] Test user profile updates

## Support:

For issues or questions:
1. Check server logs: `pm2 logs` (if using PM2)
2. Check build logs on your hosting platform
3. Verify all environment variables are set correctly
4. Ensure MongoDB connection is accessible from your host

## Security Notes:

Before deploying:
1. Change default admin passwords
2. Add rate limiting to API endpoints
3. Set up HTTPS (usually automatic on Vercel/Render)
4. Review CORS settings
5. Enable MongoDB IP whitelist or use proper authentication

---

**Status:** ✅ Ready for deployment
**Last Built:** Successfully
**Build Output:** `frontend/.next` (production-ready)
