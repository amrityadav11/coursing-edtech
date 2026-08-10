# Deployment Guide: Render

Deploy your full-stack Coursing app on Render with MongoDB Atlas and Cloudinary.

## Prerequisites

- GitHub account with your repo pushed
- Render account (free tier available)
- MongoDB Atlas account (free tier)
- Cloudinary account (free tier)
- Gmail/SMTP credentials

---

## Step 1: Setup MongoDB Atlas (Database)

### 1.1 Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up and create a new organization
3. Create a new project

### 1.2 Create Cluster
1. Click "Create a Deployment"
2. Choose **M0 (Free)** tier
3. Select your region closest to your audience
4. Click "Create Deployment"
5. Wait 5-10 minutes for cluster to initialize

### 1.3 Get Connection String
1. Click "Connect" button
2. Choose "Drivers"
3. Select Node.js and copy the connection string
4. Replace `<password>` with your database password
5. Replace `coursing` with your database name

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/coursing?retryWrites=true&w=majority
```

---

## Step 2: Push Your Code to GitHub

### 2.1 Initialize Git Repository
```bash
cd c:\Users\amritspc\Desktop\coursing-app
git init
git add .
git commit -m "Initial commit: Full-stack Coursing app"
```

### 2.2 Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Create a new repository named `coursing-app`
3. Don't initialize with README

### 2.3 Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/coursing-app.git
git push -u origin main
```

---

## Step 3: Deploy Backend on Render

### 3.1 Create New Web Service on Render
1. Go to [render.com](https://render.com)
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Select the `coursing-app` repository
6. Click "Connect"

### 3.2 Configure Web Service

**Fill in the following:**

| Field | Value |
|-------|-------|
| **Name** | `coursing-api` |
| **Environment** | Node |
| **Region** | Choose closest to you |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `node server/server.js` |

### 3.3 Add Environment Variables

Click "Environment" and add these variables:

```
PORT=10000
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/coursing?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_key_here
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=Coursing <your_email@gmail.com>
CLIENT_URL=https://coursing-client.vercel.app
CORS_ORIGIN=https://coursing-client.vercel.app
```

⚠️ **Important for Gmail:**
- Enable 2-factor authentication
- Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
- Create an app password for "Mail" and "Windows PC"
- Use this 16-character password in `SMTP_PASS`

### 3.4 Deploy Backend
1. Click "Create Web Service"
2. Render starts building (takes 2-3 minutes)
3. Check the "Logs" tab for any errors
4. Once live, you'll get a URL like: `https://coursing-api.onrender.com`

---

## Step 4: Deploy Frontend on Vercel

### 4.1 Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `coursing-app` repository
5. Select "Import"

### 4.2 Configure Project

**Project Settings:**

| Field | Value |
|-------|-------|
| **Project Name** | `coursing-client` |
| **Framework** | React |
| **Root Directory** | `./client` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

### 4.3 Add Environment Variables

Click "Environment Variables" and add:

```
VITE_API_URL=https://coursing-api.onrender.com
```

### 4.4 Deploy Frontend
1. Click "Deploy"
2. Vercel builds your frontend (takes 1-2 minutes)
3. Once complete, you'll get a URL like: `https://coursing-client.vercel.app`

---

## Step 5: Update Backend CORS & CLIENT_URL

Since you now have the frontend URL, update backend environment variables:

1. Go to Render dashboard
2. Click on your `coursing-api` web service
3. Go to "Environment"
4. Update:
   - `CLIENT_URL=https://coursing-client.vercel.app`
   - `CORS_ORIGIN=https://coursing-client.vercel.app`
5. Click "Save"
6. Service automatically redeploys

---

## Step 6: Verify Backend Server Configuration

Make sure your `server/server.js` has CORS configured:

```javascript
import cors from 'cors';

const app = express();

// CORS Configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN || process.env.CLIENT_URL,
    credentials: true
}));
```

---

## Step 7: Test Your Deployment

### 7.1 Test Backend API
Open in browser:
```
https://coursing-api.onrender.com/health
```
Should return `{ status: 'ok' }` or similar

### 7.2 Test Frontend
Open in browser:
```
https://coursing-client.vercel.app
```
Should load your home page

### 7.3 Test Full Functionality
1. Sign up a new account
2. Browse courses
3. Test payment gateway (use Razorpay test mode)
4. Check database in MongoDB Atlas

---

## Important Notes

### Cold Starts on Render
- Free tier services sleep after 15 min of inactivity
- First request takes 30-60 seconds
- Upgrade to paid plan to avoid this ($7/month)

### MongoDB Atlas Free Tier Limits
- 512MB storage
- Shared infrastructure
- Free for development/testing
- Upgrade for production

### HTTPS & SSL
- Both Render and Vercel provide free SSL/HTTPS
- No additional configuration needed

### Custom Domain (Optional)

**Add domain to Render:**
1. Go to Web Service settings
2. Click "Custom Domain"
3. Add your domain
4. Update DNS records as instructed

**Add domain to Vercel:**
1. Go to Project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as instructed

---

## Troubleshooting

### Backend won't start
- Check server logs in Render
- Verify all environment variables are set
- Check MongoDB connection string is correct

### Frontend blank/won't load
- Check browser console for API errors
- Verify `VITE_API_URL` is correct
- Check Vercel build logs

### API calls failing from frontend
- Check CORS settings in backend
- Verify `CLIENT_URL` matches frontend URL
- Check browser console for CORS errors

### Database connection errors
- Test MongoDB connection string locally
- Verify IP whitelist on MongoDB Atlas
- Check username/password are correct

### Payment gateway issues
- Use Razorpay test keys during development
- Switch to production keys when ready
- Test with test card: 4111 1111 1111 1111

---

## Maintenance & Monitoring

### Monitor Backend on Render
1. Go to Render dashboard
2. Click your service
3. Check "Logs" and "Metrics" tabs
4. Set up error notifications (Pro plan)

### Monitor Frontend on Vercel
1. Go to Vercel dashboard
2. Click your project
3. Check "Deployments" and "Analytics" tabs
4. Monitor performance and errors

### Regular Updates
```bash
# Update dependencies locally
npm update

# Commit and push to GitHub
git add .
git commit -m "Update dependencies"
git push

# Render/Vercel auto-redeploy on push
```

---

## Production Checklist

- [ ] MongoDB Atlas cluster created and connection string obtained
- [ ] All environment variables set on Render
- [ ] CORS properly configured in backend
- [ ] Gmail app password generated and configured
- [ ] Razorpay production keys obtained and configured
- [ ] Frontend deployed on Vercel
- [ ] Environment variables set on Vercel
- [ ] Backend deployed on Render
- [ ] Tested user signup/login
- [ ] Tested course browsing
- [ ] Tested payment flow
- [ ] Database verified on MongoDB Atlas
- [ ] Custom domain configured (optional)
- [ ] Error monitoring set up

---

## Next Steps

1. **Add custom domain** - Make it look professional
2. **Setup monitoring** - Get alerts for errors
3. **Enable analytics** - Track user behavior
4. **Setup backups** - MongoDB Atlas auto-backups
5. **Plan scaling** - Monitor usage and upgrade as needed

---

## Useful Links

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

---

**Happy deploying! 🚀**
