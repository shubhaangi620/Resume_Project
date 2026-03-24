# 🚀 Deployment Guide

This guide will help you deploy the AI Resume Platform with the frontend on Vercel and backend on Render.

## 📋 Prerequisites

Before you begin:
- [x] GitHub account with your code pushed to a repository
- [x] Vercel account (you already have this)
- [ ] Render account (sign up at https://render.com)
- [ ] MongoDB Atlas account for production database (free tier available at https://www.mongodb.com/cloud/atlas)
- [ ] Anthropic API key for Claude AI

---

## 🗄️ Step 1: Set Up MongoDB Atlas (Production Database)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account and log in
3. Create a new cluster (choose the free M0 tier)
4. Click "Connect" on your cluster
5. Add a database user (username & password - save these!)
6. Whitelist IP: Choose "Allow access from anywhere" (0.0.0.0/0)
7. Get your connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/`)
   - Replace `<password>` with your database user password
   - Add `/ai_resume_platform` at the end

Example final connection string:
```
mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/ai_resume_platform?retryWrites=true&w=majority
```

---

## 🔧 Step 2: Deploy Backend to Render

### 2.1 Create Render Account
1. Go to https://render.com
2. Sign up with GitHub (recommended for easy deployment)

### 2.2 Deploy the Backend

#### **Option A: Using render.yaml (Recommended)**

1. Push your code to GitHub (if not already done)
2. Go to Render Dashboard → "New" → "Web Service"
3. Connect your GitHub repository
4. Render will auto-detect the `render.yaml` file
5. Click "Apply"

#### **Option B: Manual Setup**

1. Go to Render Dashboard → "New" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: `ai-resume-backend` (or your preferred name)
   - **Region**: Choose closest to you
   - **Root Directory**: `ai-resume-platform/backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. Click "Advanced" and add environment variables:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGO_URI` | Your MongoDB Atlas connection string from Step 1 |
| `JWT_SECRET` | Generate a random 64-character string (use https://generate-secret.vercel.app/64) |
| `JWT_EXPIRES_IN` | `7d` |
| `ANTHROPIC_API_KEY` | Your Anthropic API key |
| `FRONTEND_URL` | Leave empty for now, we'll update after Vercel deployment |

5. Click "Create Web Service"
6. Wait for deployment to complete (3-5 minutes)
7. **IMPORTANT**: Copy your backend URL (e.g., `https://ai-resume-backend.onrender.com`)

---

## ☁️ Step 3: Deploy Frontend to Vercel

### 3.1 Update Environment Variables
Before deploying, you need to update the frontend configuration:

1. In your `frontend/.env` file, update:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```
Replace `your-backend-url` with the URL from Render (Step 2.7)

2. Also update `frontend/vercel.json`:
   - Find the line with `"destination": "https://your-backend-url.onrender.com/api/:path*"`
   - Replace with your actual Render URL

3. Commit and push these changes to GitHub

### 3.2 Deploy to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `ai-resume-platform/frontend`
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)

5. Add Environment Variable:
   - Click "Environment Variables"
   - Add: `VITE_API_URL` = `https://your-backend-url.onrender.com/api`

6. Click "Deploy"
7. Wait for deployment (2-3 minutes)
8. **IMPORTANT**: Copy your Vercel URL (e.g., `https://ai-resume-platform.vercel.app`)

---

## 🔗 Step 4: Connect Frontend and Backend

### 4.1 Update Backend CORS
1. Go back to Render Dashboard → Your Backend Service
2. Go to "Environment" tab
3. Add/Update the environment variable:
   - **Key**: `FRONTEND_URL`
   - **Value**: Your Vercel URL from Step 3.8 (e.g., `https://ai-resume-platform.vercel.app`)

4. Click "Save Changes"
5. Render will automatically redeploy your backend

### 4.2 Verify Deployment
1. Visit your Vercel URL
2. Try to register a new account
3. Try uploading a resume
4. Check that everything works!

---

## 🎯 Quick Reference: Environment Variables

### Backend (Render)
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai_resume_platform
JWT_SECRET=your-64-character-random-string
JWT_EXPIRES_IN=7d
ANTHROPIC_API_KEY=your-anthropic-api-key
FRONTEND_URL=https://your-app.vercel.app
```

### Frontend (Vercel)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🔍 Troubleshooting

### CORS Errors
- Make sure `FRONTEND_URL` is set correctly in Render
- Ensure there's no trailing slash in the URL

### Database Connection Issues
- Verify your MongoDB Atlas connection string
- Check that IP whitelist includes 0.0.0.0/0
- Ensure database user has correct permissions

### API Not Connecting
- Check that `VITE_API_URL` in Vercel matches your Render URL
- Verify the backend health check: `https://your-backend.onrender.com/api/health`

### Backend Sleeping (Free Tier)
- Render free tier backends sleep after 15 minutes of inactivity
- First request after sleep will take 30-60 seconds
- Consider upgrading to paid tier for production

---

## 📝 Post-Deployment Checklist

- [ ] Backend is accessible at `/api/health`
- [ ] Frontend loads without errors  
- [ ] User registration works
- [ ] User login works
- [ ] Resume upload and analysis works
- [ ] Job matching features work
- [ ] Check browser console for errors
- [ ] Test on mobile devices

---

## 🚨 Important Notes

1. **Free Tier Limitations**:
   - Render: Backend sleeps after 15 min inactivity
   - MongoDB Atlas: 512MB storage limit
   - Both are great for testing/development

2. **Security**:
   - Never commit `.env` files to GitHub
   - Use strong, random JWT_SECRET
   - Regularly rotate API keys

3. **Custom Domain** (Optional):
   - Vercel: Project Settings → Domains
   - Render: Settings → Custom Domain

---

## 📞 Support

If you encounter issues:
1. Check Render logs: Dashboard → Your Service → Logs
2. Check Vercel logs: Dashboard → Deployments → Click deployment → View function logs
3. Check browser console for frontend errors

---

**Congratulations! 🎉 Your AI Resume Platform is now live!**

Share your deployed URL and start using your app!
