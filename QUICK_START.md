# ⚡ Quick Start Guide

Get your photography portfolio up and running in 5 minutes!

## 🚀 Installation (2 minutes)

```bash
# 1. Navigate to the project directory
cd photography-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open http://localhost:5173 in your browser 🎉

## ✏️ Essential Customizations (3 minutes)

### 1. Brand Name (30 seconds)

**Files to update:** `src/components/Navigation.jsx`, `src/components/Footer.jsx`

Find and replace all instances of `LensCraft` with your brand name.

### 2. Hero Content (1 minute)

**File:** `src/pages/Home.jsx`

Update lines 50-65:
- Change the headline
- Update the tagline description
- Modify button text if needed

### 3. Contact Info (1 minute)

**File:** `src/pages/Contact.jsx`

Update lines 50-70:
- Email address
- Phone number
- Location

### 4. Add Your First Gallery Image (30 seconds)

**File:** `src/pages/Portfolio.jsx`

Replace first image URL in `galleryImages` array (around line 10) with your own image URL.

## 🎨 Color Scheme (Optional, 1 minute)

**File:** `tailwind.config.js`

Change the neon colors to match your brand:

```js
neon: {
  blue: '#YOUR_COLOR',
  purple: '#YOUR_COLOR',
  pink: '#YOUR_COLOR',
}
```

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Deploy to GitHub Pages (after setting up repository)
git add .
git commit -m "Initial deploy"
git push
```

See `DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

## 📚 Next Steps

1. ✅ Read `CUSTOMIZATION_GUIDE.md` for comprehensive customization options
2. ✅ Add all your gallery images
3. ✅ Write your About page bio
4. ✅ Update Services and pricing
5. ✅ Deploy to GitHub Pages
6. ✅ Share with the world!

## 🆘 Common Issues

**Port already in use?**
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

**Build fails?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Images not showing?**
- Check image URLs are valid
- For local images, place in `public/` folder
- Use correct path: `/photography-portfolio/your-image.jpg`

## 🎯 That's It!

You're ready to create an amazing portfolio. Need more help? Check out:
- `README.md` - Full documentation
- `CUSTOMIZATION_GUIDE.md` - Detailed customization
- `DEPLOYMENT_GUIDE.md` - Step-by-step deployment

**Happy creating! 📸✨**

