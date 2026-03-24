# Quick Deployment Checklist

Follow this checklist to deploy your AI Resume Platform:

## ✅ Pre-Deployment

- [ ] Code pushed to GitHub repository
- [ ] All features tested locally
- [ ] Environment variables documented

## 🗄️ Database Setup

- [ ] MongoDB Atlas account created
- [ ] Database cluster created (Free M0 tier)
- [ ] Database user created with password
- [ ] IP whitelist set to 0.0.0.0/0
- [ ] Connection string copied

## 🔧 Backend Deployment (Render)

- [ ] Render account created
- [ ] New Web Service created from GitHub repo
- [ ] Environment variables configured:
  - [ ] NODE_ENV=production
  - [ ] MONGO_URI=(from Atlas)
  - [ ] JWT_SECRET=(generated)
  - [ ] JWT_EXPIRES_IN=7d
  - [ ] ANTHROPIC_API_KEY
- [ ] Backend deployed successfully
- [ ] Backend URL copied
- [ ] Health check working: `https://your-backend.onrender.com/api/health`

## ☁️ Frontend Deployment (Vercel)

- [ ] Update `frontend/.env` with backend URL
- [ ] Update `frontend/vercel.json` with backend URL
- [ ] Changes committed and pushed to GitHub
- [ ] New project created on Vercel
- [ ] Repository connected
- [ ] Root directory set to `ai-resume-platform/frontend`
- [ ] Environment variable `VITE_API_URL` set
- [ ] Frontend deployed successfully
- [ ] Frontend URL copied

## 🔗 Final Configuration

- [ ] Go back to Render backend
- [ ] Add `FRONTEND_URL` environment variable with Vercel URL
- [ ] Backend redeployed automatically
- [ ] Test registration on frontend
- [ ] Test login on frontend
- [ ] Test resume upload
- [ ] Test all major features

## 🎉 Done!

Your app is live at:
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`

---

**Need help?** See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.
