# Step-by-Step Deployment Guide

Follow these exact steps to deploy your Coursing app.

---

## Phase 1: GitHub Setup (10 minutes)

### Step 1: Initialize Git & Push to GitHub

```bash
# Navigate to project root
cd c:\Users\amritspc\Desktop\coursing-app

# Initialize git (if not already initialized)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Coursing EdTech Platform"

# Set main branch
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/coursing-app.git

# Push to GitHub
git push -u origin main
```

### Step 2: Verify on GitHub
1. Go to github.com/YOUR_USERNAME/coursing-app
2. Confirm all files are there
3. Copy the HTTPS URL: `https://github.com/YOUR_USERNAME/coursing-app.git`

---

## Phase 2: Database Setup (10 minutes)

### Step 3: Create MongoDB Atlas Cluster

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Click "Sign up" (or sign in if you have account)
3. Create a new organization and project
4. Click "Create a Deployment"
5. Select "M0 (Free)" tier
6. Choose your closest region
7. Click "Create Deployment"
8. Wait 5-10 minutes for cluster to initialize
9. In "Security Quickstart":
   - Username: `coursing_user`
   - Password: Generate strong password (save it!)
   - Click "Create User"
10. Add IP Address: `0.0.0.0/0` (allow all - safe for development)
11. Click "Finish and Close"

### Step 4: Get MongoDB Connection String

1. In MongoDB Atlas, click "Connect"
2. Choose "Drivers" → "Node.js"
3. Copy the connection string
4. It looks like:
   ```
   mongodb+srv://coursing_user:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace PASSWORD with your password
6. Replace `test` database name with `coursing`:
   ```
   mongodb+srv://coursing_user:PASSWORD@cluster0.xxxxx.mongodb.net/coursing?retryWrites=true&w=majority
   ```

**SAVE THIS CONNECTION STRING** - you'll need it for backend deployment

### Step 5: Generate Random JWT Secret

In PowerShell:

```powershell
# Generate 32-character random string
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString())) | Select-Object -First 1
```

Or use an online tool: [randomkeygen.com](https://randomkeygen.com/)

**SAVE THIS JWT_SECRET**

### Step 6: Setup Gmail App Password

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Left sidebar: "Security"
3. Enable "2-Step Verification" (if not enabled)
4. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
5. Select App: "Mail"
6. Select Device: "Windows Computer"
7. Google generates a 16-character password
8. Copy it: `xxxx xxxx xxxx xxxx` (remove spaces)

**SAVE THIS APP_PASSWORD**

---

## Phase 3: Backend Deployment on Render (15 minutes)

### Step 7: Create Web Service on Render

1. Go to [render.com](https://render.com)
2. Click "Sign up" → "Continue with GitHub"
3. Authorize Render to access your GitHub
4. Click "New +" button
5. Select "Web Service"
6. Find and select your `coursing-app` repository
7. Click "Connect"

### Step 8: Configure Web Service Settings

Fill in exactly as shown:

| Setting | Value |
|---------|-------|
| **Name** | `coursing-api` |
| **Environment** | Node |
| **Region** | Choose your closest region |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `node server/server.js` |
| **Plan** | Free |

### Step 9: Add Environment Variables

Click "Advanced" → "Add Environment Variable" for each:

```
PORT: 10000
NODE_ENV: production
MONGO_URI: mongodb+srv://coursing_user:PASSWORD@cluster0.xxxxx.mongodb.net/coursing?retryWrites=true&w=majority
JWT_SECRET: (your_generated_secret_from_step_5)
RAZORPAY_KEY_ID: rzp_test_T1ShzL7pR79oOo
RAZORPAY_KEY_SECRET: 8yhDjSPUPkjUKoTeBlMBqssx
CLOUDINARY_CLOUD_NAME: dxinpjsrd
CLOUDINARY_API_KEY: 431351477165717
CLOUDINARY_API_SECRET: qNyU9wjK-_0IDk4bFiwtJKCh_WE
SMTP_HOST: smtp.gmail.com
SMTP_PORT: 587
SMTP_USER: (your_email@gmail.com)
SMTP_PASS: (16_char_app_password_from_step_6)
SMTP_FROM: Coursing <your_email@gmail.com>
CLIENT_URL: https://coursing-client.vercel.app
CORS_ORIGIN: https://coursing-client.vercel.app
```

⚠️ Replace values with your actual credentials!

### Step 10: Deploy Backend

1. Click "Create Web Service"
2. Render starts building
3. Watch the "Logs" tab for progress
4. Wait 2-3 minutes for build to complete
5. Once live, you'll see "Your service is live" ✅
6. **COPY YOUR SERVICE URL** (something like: `https://coursing-api.onrender.com`)

**SAVE THIS BACKEND URL**

---

## Phase 4: Frontend Deployment on Vercel (15 minutes)

### Step 11: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign up" → "Continue with GitHub"
3. Authorize Vercel to access GitHub
4. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
5. Click "Add New..." → "Project"
6. Find and select `coursing-app` repository
7. Click "Import"

### Step 12: Configure Project

On the "Import Project" page:

**Project Name:**
```
coursing-client
```

**Root Directory:**
```
./client
```

**Framework Preset:**
```
React
```

**Build Command:**
```
npm run build
```

**Output Directory:**
```
dist
```

Leave other settings as default.

### Step 13: Add Environment Variables

Click "Environment Variables" and add:

```
VITE_API_URL: https://coursing-api.onrender.com
```

Replace `https://coursing-api.onrender.com` with your actual backend URL from Step 10.

### Step 14: Deploy Frontend

1. Click "Deploy"
2. Vercel starts building (takes 1-2 minutes)
3. You'll see deployment progress
4. Once complete, you get a URL: `https://coursing-client.vercel.app`
5. Click the URL to test your app!

**SAVE THIS FRONTEND URL**

---

## Phase 5: Verification & Testing (10 minutes)

### Step 15: Test Backend API

1. Open your backend URL in browser:
   ```
   https://coursing-api.onrender.com
   ```
   (or add `/health` if that endpoint exists)
   
2. Should get a response (not a blank page)

### Step 16: Test Frontend

1. Open your frontend URL in browser:
   ```
   https://coursing-client.vercel.app
   ```

2. Homepage should load with your app's content
3. No errors in browser console (F12 → Console)

### Step 17: Test User Signup

1. Click "Sign Up"
2. Create a test account
3. Check MongoDB Atlas to verify user was created:
   - Go to MongoDB Atlas
   - Click your cluster
   - Go to "Collections"
   - Find `users` collection
   - Your user should be there ✅

### Step 18: Test Course Browsing

1. Login with your test account
2. Navigate to Courses
3. Courses should load from database
4. If seeded, you should see data

### Step 19: Test Payment Gateway (Optional)

1. Find a course and click "Enroll"
2. Razorpay modal should open
3. Fill with test card:
   ```
   Card Number: 4111111111111111
   Expiry: 12/25
   CVV: 123
   ```
4. Should complete payment successfully

### Step 20: Check Database

In MongoDB Atlas:
1. Go to your cluster
2. Click "Collections"
3. Verify you see:
   - `users` collection with your test user
   - `courses` collection (if seeded)
   - `enrollments` collection (if you enrolled)

---

## Phase 6: Update Backend with Frontend URL (5 minutes)

### Step 21: Update CORS on Render

Now that you have your frontend URL:

1. Go to [render.com/dashboard](https://render.com/dashboard)
2. Click your `coursing-api` service
3. Click "Environment" in sidebar
4. Find and update:
   - `CLIENT_URL: https://coursing-client.vercel.app`
   - `CORS_ORIGIN: https://coursing-client.vercel.app`
5. Click "Save"
6. Service automatically redeploys (1-2 minutes)

---

## Final Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created
- [ ] Connection string saved
- [ ] JWT secret generated
- [ ] Gmail app password created
- [ ] Backend deployed on Render
- [ ] All env variables set on Render
- [ ] Frontend deployed on Vercel
- [ ] VITE_API_URL set on Vercel
- [ ] Frontend loads at https://coursing-client.vercel.app
- [ ] Backend responds at https://coursing-api.onrender.com
- [ ] Can signup and login
- [ ] Can browse courses
- [ ] Database has data

---

## Troubleshooting During Deployment

### Backend Build Fails
1. Check "Logs" in Render
2. Common issues:
   - Wrong Node version
   - Missing dependencies
   - Typo in Start Command

**Solution:**
```bash
# Test locally first
node server/server.js

# Check for errors, fix, then redeploy
git add .
git commit -m "Fix backend error"
git push origin main
```

### Frontend Build Fails
1. Check Vercel build logs
2. Common issues:
   - Wrong Root Directory (should be `./client`)
   - Missing VITE_API_URL variable
   - Build command incorrect

**Solution:**
1. Fix settings in Vercel Project Settings
2. Click "Redeploy" button

### Backend URL Not Working
1. Check Render service is running (status should be "live")
2. Check logs for errors
3. Verify MongoDB connection string is correct

### API Calls Failing (CORS Error)
1. Check browser console (F12)
2. Verify `VITE_API_URL` on Vercel is correct
3. Update `CORS_ORIGIN` on Render if URLs changed
4. Wait 2 minutes for Render to redeploy

### Database Connection Failed
1. Verify MongoDB URI is correct
2. Check MongoDB Atlas IP whitelist (should be 0.0.0.0/0)
3. Verify username and password
4. Try connecting locally first

---

## Success! 🎉

You now have:
- ✅ Frontend running on Vercel
- ✅ Backend running on Render
- ✅ Database on MongoDB Atlas
- ✅ Payments ready with Razorpay
- ✅ Emails configured
- ✅ File uploads with Cloudinary

**Next steps:**
1. Create more test courses
2. Invite friends to test
3. Set up custom domain
4. Monitor performance
5. Plan scaling as users grow

---

## Quick Reference URLs

**After deployment:**
- **Frontend:** https://coursing-client.vercel.app
- **Backend:** https://coursing-api.onrender.com
- **Database:** mongodb.com/cloud/atlas
- **Vercel Dashboard:** vercel.com/dashboard
- **Render Dashboard:** render.com/dashboard

---

**Congratulations on deploying! 🚀**

Have questions? Check the detailed guides:
- `DEPLOYMENT_VERCEL.md` - Frontend deployment details
- `DEPLOYMENT_RENDER.md` - Backend deployment details
- `DEPLOYMENT_QUICK_START.md` - Quick reference
