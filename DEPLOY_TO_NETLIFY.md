# 🚀 Deploy to Netlify - Step by Step Guide

## What is Netlify?

**Netlify** is a free hosting platform that puts your website on the internet so anyone can visit it!

- **Current status**: Your site only works on `localhost:3000` (your computer only)
- **After Netlify**: Your site gets a URL like `your-woodworking.netlify.app` (accessible worldwide!)

---

## ✅ Prerequisites (Already Done!)

Your project is now configured for deployment:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `next.config.ts` - Static export enabled
- ✅ Placeholder images - No build errors
- ✅ Build tested - Site compiles successfully

---

## 📋 Deployment Steps

### **Option A: Deploy from GitHub (Recommended)**

This is the best approach - automatic deployments when you update your code!

#### **1. Create a GitHub Account** (if you don't have one)
- Go to: https://github.com/signup
- Sign up for free

#### **2. Install Git** (if you don't have it)
- Download: https://git-scm.com/download/win
- Install with default settings

#### **3. Initialize Git Repository**
Run these commands in your terminal:

```powershell
# Initialize git in your project
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Woodworking portfolio"
```

#### **4. Create GitHub Repository**
- Go to: https://github.com/new
- Repository name: `woodworking-portfolio` (or any name)
- Make it **Public** or **Private** (your choice)
- Click "Create repository"
- **Don't** initialize with README (you already have code)

#### **5. Push to GitHub**
Copy the commands from GitHub (they'll look like this):

```powershell
git remote add origin https://github.com/YOUR_USERNAME/woodworking-portfolio.git
git branch -M main
git push -u origin main
```

#### **6. Connect to Netlify**
- Go to: https://netlify.com
- Click **"Sign up"** → Choose **"Sign up with GitHub"**
- Click **"Add new site"** → **"Import an existing project"**
- Choose **GitHub**
- Select your `woodworking-portfolio` repository
- Netlify auto-detects settings (because of `netlify.toml`!)
- Click **"Deploy site"**

#### **7. Wait 2-3 minutes** ⏳
Netlify will:
- Clone your code
- Run `npm install`
- Run `npm run build`
- Deploy to a unique URL

#### **8. Your Site is Live!** 🎉
You'll get a URL like: `random-name-123.netlify.app`

You can change it to something nicer:
- Go to **Site settings** → **Change site name**
- Example: `johns-woodworking.netlify.app`

---

### **Option B: Deploy with Netlify CLI (Alternative)**

If you don't want to use GitHub:

#### **1. Install Netlify CLI**
```powershell
npm install -g netlify-cli
```

#### **2. Login to Netlify**
```powershell
netlify login
```
(Opens browser - authorize the app)

#### **3. Deploy**
```powershell
netlify deploy --prod
```

Follow the prompts:
- Create a new site
- Set build command: `npm run build`
- Set publish directory: `out`

---

## 🔄 Updating Your Site

### **With GitHub (Automatic)**
1. Make changes to your code
2. Run these commands:
```powershell
git add .
git commit -m "Updated projects"
git push
```
3. Netlify automatically rebuilds and deploys! (2-3 minutes)

### **With CLI (Manual)**
1. Make changes
2. Run:
```powershell
npm run build
netlify deploy --prod
```

---

## 📸 Adding Real Images

### **Before deployment:**
1. Place images in: `public/images/projects/`
2. Update `src/data/projects.json` with real filenames
3. Commit and push
4. Netlify rebuilds automatically

### **After deployment:**
You can still add images anytime - just commit and push!

---

## 🎨 Custom Domain (Optional)

Want your own domain like `johnswoodworking.com`?

1. Buy a domain (Namecheap, Google Domains, etc.)
2. In Netlify: **Site settings** → **Domain management** → **Add custom domain**
3. Update your domain's DNS settings (Netlify provides instructions)
4. Wait ~24 hours for DNS propagation
5. Netlify automatically sets up HTTPS!

---

## 🐛 Troubleshooting

### **Build fails on Netlify?**
Check the deploy log for errors:
- Missing dependencies? Add to `package.json`
- Environment variables? Set in Netlify dashboard
- Build command wrong? Check `netlify.toml`

### **Images not showing?**
- Make sure images are in `public/images/projects/`
- Check file names match exactly (case-sensitive!)
- Commit and push the `public` folder

### **Site shows old version?**
- Netlify caches aggressively
- Go to **Deploys** → **Trigger deploy** → **Clear cache and deploy**

---

## 💰 Pricing

**Free tier includes:**
- ✅ 100GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Automatic HTTPS
- ✅ Custom domains
- ✅ Instant rollbacks

**More than enough for a portfolio site!**

---

## 🎉 Summary

1. **Sign up** at netlify.com
2. **Push code** to GitHub
3. **Connect** GitHub repo to Netlify
4. **Deploy** (automatic!)
5. **Share** your URL with the world!

Your beautifully crafted woodworking portfolio will be live for anyone to see! 🪵✨

---

## 📚 Resources

- Netlify Docs: https://docs.netlify.com/
- Next.js + Netlify: https://docs.netlify.com/frameworks/next-js/
- Git Basics: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control

---

## ⚡ Quick Commands Reference

```powershell
# Test build locally
npm run build

# Initialize git
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin YOUR_REPO_URL
git push -u origin main

# Update after changes
git add .
git commit -m "Your message"
git push
```

Need help? The build log in Netlify shows exactly what went wrong!
