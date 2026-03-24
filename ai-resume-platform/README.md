# 🤖 AI Resume Analyzer & Job Match Platform

A full-stack MERN application that uses Claude AI to analyze resumes, provide actionable feedback, recommend projects, and match jobs in real-time across India.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite, Framer Motion, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| AI | Anthropic Claude API (claude-opus-4-5) |
| File Upload | Multer + pdf-parse |
| UI | Custom CSS Variables, Lucide React icons |

---

## 🚀 Setup Instructions

### Prerequisites
Make sure these are installed:
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community OR use MongoDB Atlas (free cloud)
- **Git** → https://git-scm.com

---

### Step 1 — Get an Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up / log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with `sk-ant-...`)

---

### Step 2 — Clone / Setup the Project

If you're starting fresh, your folder structure should look like:
```
ai-resume-platform/
├── backend/
└── frontend/
```

---

### Step 3 — Setup Backend

```bash
# Navigate to backend
cd ai-resume-platform/backend

# Install dependencies
npm install

# Create your .env file (copy from example)
cp .env.example .env
```

Now open `.env` and fill in:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai_resume_platform
JWT_SECRET=make_this_a_long_random_string_at_least_32_chars
JWT_EXPIRES_IN=7d
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE
NODE_ENV=development
```

#### MongoDB Options:
- **Local MongoDB**: Install MongoDB Community, it runs on port 27017 by default
- **MongoDB Atlas (free cloud)**:
  1. Go to https://cloud.mongodb.com
  2. Create free cluster
  3. Click "Connect" → "Connect your application"
  4. Copy connection string and replace MONGO_URI

---

### Step 4 — Setup Frontend

```bash
# Navigate to frontend
cd ai-resume-platform/frontend

# Install dependencies
npm install

# The .env file is already configured for local development
# VITE_API_URL=http://localhost:5000/api
```

---

### Step 5 — Run the Application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd ai-resume-platform/backend
npm run dev
# Should show: 🚀 Server running on port 5000
# Should show: ✅ MongoDB Connected
```

**Terminal 2 — Frontend:**
```bash
cd ai-resume-platform/frontend
npm run dev
# Should show: Local: http://localhost:5173
```

Open browser: **http://localhost:5173** 🎉

---

## 📂 Project Structure

```
ai-resume-platform/
│
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Register, login, getMe
│   │   ├── resumeController.js # Upload, analyze, CRUD
│   │   └── jobController.js   # Job recommendations, save/remove
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT protection
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Resume.js          # Resume + analysis schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── resumeRoutes.js
│   │   └── jobRoutes.js
│   ├── services/
│   │   ├── claudeService.js   # AI analysis with Claude
│   │   └── jobScraperService.js # Job fetching
│   ├── uploads/               # Resume files stored here
│   ├── server.js              # Express app entry point
│   └── .env                   # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── LoadingSpinner.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx   # Global auth state
    │   ├── pages/
    │   │   ├── Landing.jsx       # Homepage
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx     # User dashboard
    │   │   ├── ResumeUpload.jsx  # Upload + drag & drop
    │   │   ├── Analysis.jsx      # Full analysis display
    │   │   └── Jobs.jsx          # Job recommendations
    │   ├── services/
    │   │   └── api.js            # Axios API calls
    │   ├── App.jsx               # Router setup
    │   ├── main.jsx
    │   └── index.css             # Global styles
    ├── index.html
    └── vite.config.js
```

---

## 🔌 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user (protected) |

### Resume
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/resume/upload | Upload + analyze resume (protected) |
| GET | /api/resume | Get all user resumes (protected) |
| GET | /api/resume/:id | Get single resume (protected) |
| DELETE | /api/resume/:id | Delete resume (protected) |

### Jobs
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/jobs/recommendations | Get job recommendations (protected) |
| POST | /api/jobs/save | Save a job (protected) |
| GET | /api/jobs/saved | Get saved jobs (protected) |
| DELETE | /api/jobs/save/:jobId | Remove saved job (protected) |

---

## 🎯 Features

### ✅ Resume Analysis
- **AI-powered analysis** using Claude Opus
- **Overall Score** (0-100) with visual circle indicator
- **ATS Score** — checks if resume passes tracking systems
- **Tech Stack Detection** — identifies all technologies used
- **Experience Level** — Fresher / Junior / Mid / Senior / Lead
- **Strengths & Weaknesses** — specific, actionable feedback
- **Missing Skills** — skills you should add based on your stack
- **Improvement Suggestions** — categorized by priority (High/Medium/Low)
- **Career Path Suggestion** — where you should be heading
- **Target Job Roles** — exact job titles to apply for

### ✅ Project Recommendations
- Tailored to YOUR exact tech stack
- Difficulty levels (Beginner/Intermediate/Advanced)
- Why each project matters for hiring
- Technologies to use for each project

### ✅ Job Matching
- Jobs matched to your tech stack in real-time
- Match score (%) for each job
- Filter by remote, search by keyword
- Sort by match score or posting date
- Save jobs for later
- Direct apply links (Naukri, LinkedIn, etc.)

### ✅ Authentication
- JWT-based secure authentication
- Password hashing with bcrypt
- Protected routes on both frontend and backend
- Auto-logout on token expiry

---

## 🔧 Customization

### Adding Real Job APIs

For production, you can integrate:
1. **Naukri API** — Contact naukri.com for API access
2. **LinkedIn Jobs API** — Via RapidAPI ($)
3. **JSearch API** (RapidAPI) — Has India jobs, ~100 free calls/month
4. **Remotive API** — Free, remote jobs

To add JSearch API, in `jobScraperService.js`:
```javascript
const response = await axios.get('https://jsearch.p.rapidapi.com/search', {
  params: { query: `${query} India`, page: 1, num_pages: 2 },
  headers: {
    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
  }
});
```

---

## 🚨 Common Issues

### "Cannot extract text from PDF"
- The PDF might be a scanned image. Use a PDF with actual text.
- Try converting with ilovepdf.com or using a regular text resume.

### "MongoDB connection failed"
- Make sure MongoDB is running: `mongod` in terminal
- Or use MongoDB Atlas cloud connection string

### "Anthropic API error"
- Check your API key in .env
- Make sure you have credits in your Anthropic account
- Analysis can take 15-30 seconds, don't close the tab

### Frontend not connecting to backend
- Make sure backend is running on port 5000
- Check vite.config.js proxy settings
- Verify VITE_API_URL in frontend .env

---

## 🌟 Future Enhancements

- [ ] LinkedIn OAuth login
- [ ] Resume builder with AI suggestions
- [ ] Email alerts for new job matches
- [ ] Interview preparation tips
- [ ] Salary comparison by city/role
- [ ] Resume version history
- [ ] Export analysis as PDF report
- [ ] Admin dashboard with analytics

---

## 📝 License

MIT — free to use, modify, and distribute.
