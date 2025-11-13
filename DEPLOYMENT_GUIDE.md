# 🚀 Deployment Guide

Complete guide to deploying your photography portfolio to GitHub Pages.

## Prerequisites

- GitHub account
- Git installed on your computer
- Your portfolio customized and ready to deploy

## 📋 Pre-Deployment Checklist

Before deploying, make sure you've:

- [ ] Customized all content (brand name, bio, services, etc.)
- [ ] Added your own gallery images
- [ ] Updated contact information
- [ ] Tested locally (`npm run dev`)
- [ ] Built successfully (`npm run build`)
- [ ] Updated repository name in configs (if different from `photography-portfolio`)

## 🎯 Deployment Steps

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the **+** icon in the top right, select **New repository**
3. Repository details:
   - **Name:** `photography-portfolio` (or your preferred name)
   - **Description:** "My professional photography portfolio website"
   - **Visibility:** Public
   - **DO NOT** initialize with README, .gitignore, or license
4. Click **Create repository**

### Step 2: Configure Repository Name

If you used a different name than `photography-portfolio`, update these files:

**vite.config.js**
```js
export default defineConfig({
  plugins: [react()],
  base: '/YOUR-REPO-NAME/',  // ← Update this
})
```

**src/App.jsx**
```jsx
<Router basename="/YOUR-REPO-NAME">  {/* ← Update this */}
```

### Step 3: Initialize Git and Push

Open terminal in your project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Photography portfolio"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your actual GitHub username and repository name.

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. In the left sidebar, click **Pages**
4. Under **Source**, select **GitHub Actions**
5. Wait a moment - the page might refresh

### Step 5: Automatic Deployment

The GitHub Actions workflow will automatically:
1. Detect your push to the main branch
2. Install dependencies
3. Build your project
4. Deploy to GitHub Pages

**Monitor deployment:**
1. Go to the **Actions** tab in your repository
2. You should see a workflow run in progress
3. Wait for it to complete (usually 2-3 minutes)
4. Green checkmark = successful deployment ✅

### Step 6: Access Your Site

Once deployed, your site will be available at:

```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

For example:
```
https://johndoe.github.io/photography-portfolio/
```

## 🔄 Updating Your Site

After making changes to your portfolio:

```bash
# Stage your changes
git add .

# Commit with a descriptive message
git commit -m "Update: Added new gallery images"

# Push to GitHub
git push
```

The GitHub Actions workflow will automatically rebuild and redeploy your site!

## 🎨 Custom Domain (Optional)

Want to use your own domain like `www.yourname.com`?

### Step 1: Add CNAME File

Create a file named `CNAME` in the `public` folder:

```
www.yourname.com
```

### Step 2: Configure DNS

Add these DNS records with your domain provider:

**For apex domain (yourname.com):**
```
Type: A
Name: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: YOUR-USERNAME.github.io
```

### Step 3: Enable in GitHub

1. Go to Settings → Pages
2. Under **Custom domain**, enter your domain
3. Click **Save**
4. Wait for DNS verification (can take up to 24 hours)
5. Check **Enforce HTTPS** once verified

## 🐛 Troubleshooting

### Issue: Blank Page After Deployment

**Cause:** Base URL mismatch

**Fix:**
1. Check `vite.config.js` - base should match your repo name
2. Check `src/App.jsx` - basename should match your repo name
3. Rebuild and push:
   ```bash
   npm run build
   git add .
   git commit -m "Fix: Update base URL"
   git push
   ```

### Issue: 404 on Page Refresh

**Cause:** GitHub Pages doesn't support client-side routing by default

**Fix:** Already handled! The project includes a custom 404.html setup. If issues persist:

Create `public/404.html`:
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Redirecting...</title>
    <script>
      sessionStorage.redirect = location.href;
    </script>
    <meta http-equiv="refresh" content="0;URL='/'">
  </head>
</html>
```

### Issue: Images Not Loading

**Cause:** Incorrect image paths

**Fix:**
- For external images: Use full URLs (https://...)
- For local images in `public/`: Use `/YOUR-REPO-NAME/path/to/image.jpg`
- Example: `/photography-portfolio/gallery/photo1.jpg`

### Issue: GitHub Actions Failing

**Cause:** Various build errors

**Fix:**
1. Check the **Actions** tab for error details
2. Common fixes:
   - Run `npm install` locally
   - Run `npm run build` locally to catch errors
   - Check Node version (should be 18+)
   - Verify all imports are correct

### Issue: Changes Not Showing

**Cause:** Browser cache

**Fix:**
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Wait a few minutes for deployment to complete
4. Check Actions tab to confirm deployment finished

## 📊 Monitoring & Analytics

### Add Google Analytics

1. Get your GA4 Measurement ID from Google Analytics
2. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Monitor Site Performance

Use these free tools:
- **Google PageSpeed Insights:** https://pagespeed.web.dev/
- **GTmetrix:** https://gtmetrix.com/
- **WebPageTest:** https://www.webpagetest.org/

## 🔒 Security Best Practices

1. **Never commit sensitive data:**
   - API keys
   - Private credentials
   - Personal information

2. **Use environment variables:**
   - Store sensitive data in GitHub Secrets
   - Access via `import.meta.env.VITE_YOUR_VARIABLE`

3. **Keep dependencies updated:**
   ```bash
   npm audit
   npm update
   ```

## 🎯 Performance Optimization

### Before Deploying

1. **Optimize images:**
   - Use WebP format when possible
   - Compress images (try [TinyPNG](https://tinypng.com/))
   - Max size: 1920px width for fullscreen images

2. **Audit bundle size:**
   ```bash
   npm run build
   ```
   Check the output - total size should be under 1MB ideally

3. **Test on mobile:**
   - Use Chrome DevTools device emulation
   - Test on real devices if possible

### After Deploying

1. **Run Lighthouse audit:**
   - Open Chrome DevTools (F12)
   - Go to Lighthouse tab
   - Run audit
   - Aim for 90+ scores

2. **Monitor load times:**
   - First Contentful Paint (FCP) < 1.8s
   - Largest Contentful Paint (LCP) < 2.5s

## 📈 SEO Checklist

After deployment:

- [ ] Submit sitemap to Google Search Console
- [ ] Add site to Bing Webmaster Tools
- [ ] Verify Open Graph tags work (use [opengraph.xyz](https://www.opengraph.xyz/))
- [ ] Test structured data (use [Google Rich Results Test](https://search.google.com/test/rich-results))
- [ ] Register with photography directories

## 🔄 Continuous Deployment

Your site is now set up for continuous deployment!

**Workflow:**
1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub
4. Automatic deployment happens
5. Changes live in 2-3 minutes

**Best practices:**
- Test locally before pushing
- Write descriptive commit messages
- Create branches for major changes
- Keep your main branch stable

## 🆘 Getting Help

**Documentation:**
- GitHub Pages: https://docs.github.com/en/pages
- Vite: https://vitejs.dev/guide/
- React: https://react.dev/

**Community:**
- Stack Overflow
- GitHub Discussions
- Dev.to

**Check Deployment Status:**
```
https://github.com/YOUR-USERNAME/YOUR-REPO-NAME/actions
```

## ✅ Post-Deployment Checklist

After your site is live:

- [ ] Test all pages load correctly
- [ ] Check navigation works on all pages
- [ ] Verify images load properly
- [ ] Test contact form (if integrated)
- [ ] Check mobile responsiveness
- [ ] Test dark/light mode toggle
- [ ] Verify all links work
- [ ] Test on different browsers
- [ ] Check page load speed
- [ ] Share with friends for feedback!

## 🎉 You're Live!

Congratulations! Your photography portfolio is now live on the internet.

**Next steps:**
1. Share your site URL on social media
2. Add it to your email signature
3. Include it on business cards
4. Submit to photography platforms
5. Start getting clients! 📸

---

**Need help?** Create an issue on GitHub or check the main README.md

**Happy shooting! 📸✨**

