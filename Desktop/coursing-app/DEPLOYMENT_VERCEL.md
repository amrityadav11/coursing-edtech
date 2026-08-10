# Deployment Guide: Vercel (Frontend) + Alternative Backend Options

Deploy your Coursing frontend on Vercel with flexibility for backend hosting.

---

## Architecture Options

### Option 1: Vercel Frontend + Render Backend ⭐ Recommended
- Frontend: Vercel (free, optimized for React)
- Backend: Render (free tier with limitations)
- Database: MongoDB Atlas (free tier)
- **Best for:** Full-stack apps with best free tier combination

### Option 2: Vercel Frontend + Vercel Backend
- Frontend: Vercel (free)
- Backend: Vercel Serverless Functions (limited free tier)
- Database: MongoDB Atlas (free tier)
- **Best for:** Simple backends, auto-scaling needs

### Option 3: Vercel Frontend + Railway Backend
- Frontend: Vercel (free)
- Backend: Railway (free $5 credit/month)
- Database: MongoDB Atlas (free tier)
- **Best for:** Lightweight deployments

---

## Quick Deploy: Vercel Frontend (All Architectures)

### Step 1: Prepare Your Repository

#### 1.1 Create .vercelignore
Create `.vercelignore` in your root directory:

```
/server
/node_modules
*.log
.env.local
.DS_Store
```

#### 1.2 Create vercel.json Configuration
Create `vercel.json` in root:

```json
{
  "version": 2,
  "buildCommand": "cd client && npm install && npm run build",
  "outputDirectory": "client/dist",
  "env": {
    "VITE_API_URL": "@vite_api_url"
  },
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Credentials", "value": "true" },
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Access-Control-Allow-Methods", "value": "GET,OPTIONS,PATCH,DELETE,POST,PUT" },
        { "key": "Access-Control-Allow-Headers", "value": "X-CSRF-Token,X-Requested-With,Accept,Accept-Version,Content-Length,Content-MD5,Content-Type,Date,X-Api-Version" }
      ]
    }
  ]
}
```

#### 1.3 Update vite.config.js
Ensure proper build output:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
})
```

#### 1.4 Push to GitHub

```bash
git add .
git commit -m "Add Vercel configuration"
git push origin main
```

---

### Step 2: Deploy Frontend on Vercel

#### 2.1 Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "Add New..." → "Project"
5. Select your `coursing-app` repository
6. Click "Import"

#### 2.2 Configure Project Settings

**Step 1: Project Configuration**
- **Project Name:** `coursing-client` (or your preference)
- **Framework Preset:** React
- **Root Directory:** `./client`

**Step 2: Build Settings**
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

#### 2.3 Add Environment Variables

Click "Environment Variables" and add:

```
VITE_API_URL=YOUR_BACKEND_URL_HERE
```

Replace `YOUR_BACKEND_URL_HERE` with:
- **Render:** `https://coursing-api.onrender.com`
- **Vercel Functions:** `https://your-project.vercel.app/api`
- **Railway:** `https://your-backend.railway.app`

#### 2.4 Deploy
1. Click "Deploy"
2. Wait for build to complete (1-2 minutes)
3. Access your site at: `https://coursing-client.vercel.app`

---

## Backend Deployment: Choose Your Option

---

## Option A: Render Backend (⭐ Recommended)

### Why Render?
- Free tier for Node.js
- Easy deployment from GitHub
- MongoDB Atlas integration
- Good for learning/small projects

### Deploy Steps

#### A.1 Update server/server.js

Add CORS configuration:

```javascript
import cors from 'cors';

const app = express();

app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:5000',
        'https://coursing-client.vercel.app',
        process.env.CLIENT_URL
    ],
    credentials: true
}));
```

#### A.2 Create Render Web Service

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** `coursing-api`
   - **Environment:** Node
   - **Region:** Choose closest to you
   - **Build Command:** `npm install`
   - **Start Command:** `node server/server.js`

#### A.3 Add Environment Variables on Render

```
PORT=10000
NODE_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/coursing
JWT_SECRET=your_very_long_random_secret_key_32_chars_min
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=Coursing <your_email@gmail.com>
CLIENT_URL=https://coursing-client.vercel.app
CORS_ORIGIN=https://coursing-client.vercel.app
```

#### A.4 Deploy
- Click "Create Web Service"
- Render builds and deploys automatically
- Copy your backend URL: `https://coursing-api.onrender.com`
- Update Vercel environment variable

---

## Option B: Vercel Serverless Functions

### Why Vercel Functions?
- No separate backend deployment
- Automatic scaling
- Same platform as frontend
- Limited free tier

### Setup Steps

#### B.1 Create API Routes

Create `api/` directory in root:

```
/api
  /auth.js
  /courses.js
  /payments.js
```

Example: `api/hello.js`
```javascript
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Vercel!' });
}
```

#### B.2 Migrate Express Routes to Serverless

Create `api/courses.js`:

```javascript
import { courseAPI } from '../server/routes/courseRoutes.js';

export default async function handler(req, res) {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  
  // Route to appropriate handler
  if (req.method === 'GET') {
    return await courseAPI.getPublic(req, res);
  }
  
  res.status(405).json({ error: 'Method not allowed' });
}
```

#### B.3 Update Vercel Environment

Add in `vercel.json`:
```json
{
  "functions": {
    "api/**/*.js": {
      "memory": 1024,
      "maxDuration": 30
    }
  }
}
```

#### B.4 Deploy
- Vercel automatically deploys `/api` routes
- Access at: `https://your-project.vercel.app/api/courses`

**⚠️ Limitation:** Free tier has 10 seconds execution limit per function

---

## Option C: Railway Backend

### Why Railway?
- $5 free credit per month
- Easy deployment
- Great for small projects
- Good documentation

### Deploy Steps

#### C.1 Connect to Railway

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `coursing-app` repository

#### C.2 Configure Railway

1. Add environment variables (same as Render)
2. Set start command: `node server/server.js`
3. Railway detects `package.json` and builds automatically

#### C.3 Get Backend URL
- Go to "Settings"
- Copy the public URL (e.g., `https://your-project.railway.app`)
- Update Vercel environment variable

---

## Complete Deployment Checklist

### Pre-Deployment
- [ ] GitHub repository created and pushed
- [ ] `.gitignore` includes sensitive files
- [ ] All environment variables documented
- [ ] MongoDB Atlas cluster ready
- [ ] Razorpay test keys obtained
- [ ] Gmail app password created
- [ ] Cloudinary account setup complete

### Frontend (Vercel)
- [ ] `vercel.json` created in root
- [ ] `VITE_API_URL` configured correctly
- [ ] Build succeeds locally: `npm run build`
- [ ] Vercel deployment complete
- [ ] Frontend URL accessible

### Backend (Render/Railway/Vercel)
- [ ] CORS configured properly
- [ ] All environment variables set
- [ ] Database connection tested
- [ ] Health check endpoint works
- [ ] Backend URL accessible

### Testing
- [ ] Homepage loads
- [ ] Can sign up
- [ ] Can login
- [ ] Can browse courses
- [ ] Payment gateway works (test mode)
- [ ] File uploads work (Cloudinary)
- [ ] Emails send (SMTP)

---

## Environment Variables Reference

### Backend Environment Variables

| Variable | Example | Source |
|----------|---------|--------|
| `MONGO_URI` | `mongodb+srv://...` | MongoDB Atlas |
| `JWT_SECRET` | `your_long_random_key` | Generate yourself |
| `RAZORPAY_KEY_ID` | `rzp_test_...` | Razorpay Dashboard |
| `RAZORPAY_KEY_SECRET` | `xxxxx` | Razorpay Dashboard |
| `CLOUDINARY_CLOUD_NAME` | `your_name` | Cloudinary Dashboard |
| `CLOUDINARY_API_KEY` | `xxxxx` | Cloudinary Dashboard |
| `CLOUDINARY_API_SECRET` | `xxxxx` | Cloudinary Dashboard |
| `SMTP_USER` | `your@gmail.com` | Gmail Account |
| `SMTP_PASS` | `app_password` | Gmail App Passwords |

### Frontend Environment Variables

| Variable | Example |
|----------|---------|
| `VITE_API_URL` | `https://coursing-api.onrender.com` |

---

## Accessing Your Deployed App

After successful deployment:

**Frontend:** `https://coursing-client.vercel.app`
**Backend:** `https://coursing-api.onrender.com` (or your chosen option)
**Admin:** Create account and update user role in MongoDB

---

## Monitoring & Maintenance

### Vercel Monitoring
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. Check "Deployments" tab for latest builds
4. Monitor "Analytics" for performance metrics
5. Review "Error Tracking" for bugs

### Render Monitoring
1. Go to [render.com/dashboard](https://render.com/dashboard)
2. Click your service
3. Check "Logs" for errors
4. Monitor "Metrics" for performance
5. Check uptime status

### MongoDB Monitoring
1. Go to MongoDB Atlas dashboard
2. Check "Metrics" for database performance
3. Monitor storage usage
4. Review authentication activity

---

## Troubleshooting

### Frontend deployment fails
- Check build logs in Vercel
- Verify `VITE_API_URL` is set
- Ensure client directory has `package.json`

### Backend API calls fail
- Check CORS settings on backend
- Verify `CLIENT_URL` matches frontend URL
- Check browser console for CORS errors

### Database connection fails
- Test connection string locally
- Verify IP whitelist on MongoDB Atlas
- Check username and password

### Payment gateway not working
- Ensure using test keys (rzp_test_)
- Check Razorpay account is verified
- Test with provided test card

### Emails not sending
- Verify Gmail app password (not regular password)
- Enable "Less secure apps" if needed
- Check SMTP settings

---

## Scale Up Your Deployment

When ready for production:

1. **Upgrade from free tier:**
   - Render: $7/month per service
   - Railway: Upgrade from $5 credit
   - Vercel: $20/month Pro plan

2. **Use production credentials:**
   - Switch Razorpay keys from test to production
   - Update database to production MongoDB cluster
   - Use production Cloudinary account

3. **Add custom domain:**
   - Vercel: Go to Project Settings → Domains
   - Render: Go to Web Service Settings → Custom Domain
   - Update DNS records as instructed

4. **Enable monitoring:**
   - Set up error alerts
   - Configure performance monitoring
   - Enable database backups

---

## Cost Breakdown (Monthly)

| Component | Cost | Notes |
|-----------|------|-------|
| Frontend (Vercel) | $0 | Free tier generous for React apps |
| Backend (Render) | $0 | Free tier with limitations |
| Backend (Railway) | $5 | Free credit + $5 usage |
| Database (MongoDB) | $0 | Free 512MB tier |
| Domain (optional) | $10-15 | Annual registration fee |
| Email (Gmail) | $0 | Free with app password |
| **Total (Free)** | **$0-5** | **Perfect for learning** |

---

## Next Steps

1. Choose your backend option (Render recommended)
2. Push code to GitHub
3. Deploy frontend on Vercel
4. Deploy backend on chosen platform
5. Test all features thoroughly
6. Set up monitoring and alerts
7. Plan scaling strategy

---

## Useful Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Razorpay Docs](https://razorpay.com/docs/)
- [Cloudinary Docs](https://cloudinary.com/documentation)

---

**Deploy confidently! 🚀**
