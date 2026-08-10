# Quick Deployment Reference

**TL;DR** - Deploy in 30 minutes with this quick reference.

---

## 1. Prepare Code (5 minutes)

```bash
# 1. Update .env with production URLs (will set later)
# 2. Commit and push to GitHub
cd c:\Users\amritspc\Desktop\coursing-app
git add .
git commit -m "Prepare for deployment"
git push origin main
```

---

## 2. Setup Databases (5 minutes)

### MongoDB Atlas
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create cluster (Free M0 tier)
3. Get connection string: `mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/coursing`
4. Whitelist IP: 0.0.0.0/0 (allow all)

### Gmail App Password
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Enable 2-factor authentication
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate password for Mail on Windows
5. Use the 16-character password as `SMTP_PASS`

---

## 3. Deploy Backend - Option A: Render (Recommended) ⭐

### 3.1 Setup on Render (5 minutes)
1. Go to [render.com](https://render.com) → Sign in with GitHub
2. Click "New Web Service"
3. Select your repository
4. Configure:
   ```
   Name: coursing-api
   Environment: Node
   Build: npm install
   Start: node server/server.js
   ```

### 3.2 Set Environment Variables on Render
```
PORT=10000
NODE_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/coursing
JWT_SECRET=generate_32_char_random_string
RAZORPAY_KEY_ID=rzp_test_T1ShzL7pR79oOo
RAZORPAY_KEY_SECRET=8yhDjSPUPkjUKoTeBlMBqssx
CLOUDINARY_CLOUD_NAME=dxinpjsrd
CLOUDINARY_API_KEY=431351477165717
CLOUDINARY_API_SECRET=qNyU9wjK-_0IDk4bFiwtJKCh_WE
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=16_char_app_password
SMTP_FROM=Coursing <your_email@gmail.com>
CLIENT_URL=https://coursing-client.vercel.app
CORS_ORIGIN=https://coursing-client.vercel.app
```

### 3.3 Deploy
- Click "Create Web Service"
- Wait 2-3 minutes for build
- Get URL: `https://coursing-api.onrender.com`

---

## 4. Deploy Frontend - Vercel (5 minutes)

### 4.1 Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your repository

### 4.2 Configure
```
Project Name: coursing-client
Framework: React
Root Directory: ./client
Build Command: npm run build
Output Directory: dist
```

### 4.3 Add Environment Variable
```
VITE_API_URL=https://coursing-api.onrender.com
```

### 4.4 Deploy
- Click "Deploy"
- Wait 1-2 minutes
- Get URL: `https://coursing-client.vercel.app`

---

## 5. Test Everything (5 minutes)

✅ **Frontend loads:** https://coursing-client.vercel.app
✅ **API responds:** https://coursing-api.onrender.com/health (if endpoint exists)
✅ **Sign up works:** Create test account
✅ **Database connected:** Check MongoDB Atlas
✅ **Payments ready:** Use test card: 4111 1111 1111 1111

---

## Environment Variables Cheat Sheet

### For Render Backend
```env
PORT=10000
NODE_ENV=production
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/coursing
JWT_SECRET=your_long_random_secret_key_here_minimum_32_characters
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_char_app_password
SMTP_FROM=Coursing <your_email@gmail.com>
CLIENT_URL=https://coursing-client.vercel.app
CORS_ORIGIN=https://coursing-client.vercel.app
```

### For Vercel Frontend
```env
VITE_API_URL=https://coursing-api.onrender.com
```

---

## Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend fails to start | Check logs in Render, verify MongoDB URI |
| CORS errors | Update `CORS_ORIGIN` on Render to match Vercel URL |
| API calls fail | Verify `VITE_API_URL` on Vercel matches backend URL |
| Can't sign up | Check SMTP settings, verify Gmail app password |
| Payments don't work | Ensure using test keys (rzp_test_) |
| Images don't upload | Verify Cloudinary credentials |

---

## Alternative Backend Options

### Option B: Railway
1. Go to [railway.app](https://railway.app)
2. Create project from GitHub repo
3. Set environment variables (same as above)
4. Get URL from Settings
5. Update Vercel `VITE_API_URL`

### Option C: Heroku (paid only now)
- $7/month minimum (no free tier)
- Not recommended for learning

---

## Verify Deployment Success

### Check Frontend
```bash
# Should see your homepage
https://coursing-client.vercel.app
```

### Check Backend
```bash
# Request from frontend to backend
Open DevTools → Network → make any API call
Status should be 200, not CORS errors
```

### Check Database
1. MongoDB Atlas dashboard
2. Collections should have users/courses data
3. Connection info: Verify no connection errors

---

## What's Included

✅ Frontend React app with Vite
✅ Backend Node.js/Express server
✅ MongoDB database
✅ Razorpay payment gateway
✅ Cloudinary file uploads
✅ Email functionality
✅ JWT authentication
✅ Role-based access (admin/instructor/student)
✅ Animations and responsive design

---

## Costs

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel | Unlimited projects | $0 |
| Render | 1 free service | $0 |
| MongoDB Atlas | 512MB storage | $0 |
| Razorpay | Test mode | $0 |
| Cloudinary | 25 credits/month | $0 |
| Gmail | App passwords | $0 |
| **Total** | - | **$0** |

---

## Next: Go Live with Custom Domain

1. Buy domain (namecheap, godaddy, etc) - ~$10/year
2. Add to Vercel: Project Settings → Domains
3. Add to Render (optional): Service Settings → Custom Domains
4. Update DNS records as instructed

---

## Post-Deployment Checklist

- [ ] Frontend accessible at custom domain
- [ ] Backend API responding
- [ ] User signup/login working
- [ ] Courses loading from database
- [ ] Payment gateway functioning
- [ ] File uploads working
- [ ] Emails sending
- [ ] Mobile responsive
- [ ] No console errors

---

## Need Help?

**Frontend issues?**
- Check Vercel Deployments → Logs
- Browser DevTools Console

**Backend issues?**
- Check Render Logs
- Verify MongoDB connection
- Test API with Postman

**Payment issues?**
- Check Razorpay test keys
- Try test card: 4111 1111 1111 1111

---

🎉 **You're deployed! Celebrate! 🚀**
