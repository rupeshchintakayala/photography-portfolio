# 📸 Photography Portfolio - LensCraft

A stunning, futuristic photography portfolio website built with React, Tailwind CSS, and Framer Motion. Designed to showcase your work with smooth animations, glassmorphism effects, and a modern dark/light theme toggle.

![Portfolio Preview](https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&h=400&fit=crop)

## ✨ Features

- **🎨 Futuristic Design** - Modern, minimalistic UI with glassmorphism and neon accents
- **🌓 Dark/Light Mode** - Seamless theme switching with persistent preferences
- **📱 Fully Responsive** - Mobile-first design that looks great on all devices
- **⚡ Smooth Animations** - Powered by Framer Motion for buttery smooth transitions
- **🎯 Custom Cursor** - Unique interactive cursor effect on desktop
- **🖼️ Dynamic Gallery** - Masonry grid layout with category filtering
- **📸 Image Modal** - Full-screen image viewer with navigation
- **♿ Accessible** - Built with accessibility best practices
- **🚀 Performance Optimized** - Lazy loading images and optimized builds
- **📦 Easy Deployment** - GitHub Pages ready with GitHub Actions

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **React Router** - Client-side routing
- **React Icons** - Beautiful icon library

## 📁 Project Structure

```
photography-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── public/                     # Static assets
├── src/
│   ├── components/             # Reusable components
│   │   ├── CustomCursor.jsx   # Custom cursor effect
│   │   ├── Footer.jsx          # Site footer
│   │   ├── Layout.jsx          # Main layout wrapper
│   │   ├── Navigation.jsx      # Navigation bar
│   │   └── ThemeToggle.jsx     # Dark/light mode toggle
│   ├── context/
│   │   └── ThemeContext.jsx    # Theme state management
│   ├── pages/                  # Page components
│   │   ├── Home.jsx            # Landing page with hero
│   │   ├── Portfolio.jsx       # Gallery with filtering
│   │   ├── About.jsx           # About page
│   │   ├── Services.jsx        # Services offerings
│   │   └── Contact.jsx         # Contact form
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- Git for version control

### Installation

1. **Clone or download this repository:**

```bash
cd photography-portfolio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to `http://localhost:5173` to see your portfolio in action!

## 🎨 Customization

### Update Site Information

1. **Brand Name & Logo** - Edit `src/components/Navigation.jsx` and `src/components/Footer.jsx`
2. **Hero Content** - Modify `src/pages/Home.jsx` to update tagline and call-to-action
3. **About Information** - Update your bio and story in `src/pages/About.jsx`
4. **Services & Pricing** - Customize offerings in `src/pages/Services.jsx`
5. **Contact Details** - Update email, phone, and social links in `src/pages/Contact.jsx`

### Add Your Gallery Images

**Option 1: Using External Images (Recommended for GitHub Pages)**

Replace the Unsplash placeholder URLs in `src/pages/Portfolio.jsx` with your own image URLs:

```javascript
const galleryImages = [
  { 
    id: 1, 
    category: 'portraits', 
    src: 'YOUR_IMAGE_URL_HERE',
    title: 'Your Image Title' 
  },
  // Add more images...
]
```

**Option 2: Using Local Images**

1. Add images to `public/gallery/` folder
2. Update image paths in `src/pages/Portfolio.jsx`:

```javascript
src: '/photography-portfolio/gallery/your-image.jpg'
```

### Update Colors & Theme

Modify `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  neon: {
    blue: '#00f0ff',    // Change to your preferred colors
    purple: '#b794f4',
    pink: '#ff006e',
    green: '#00ff9f',
  },
}
```

### Configure Base URL

If your GitHub Pages URL is different, update `vite.config.js`:

```javascript
base: '/your-repo-name/',
```

Also update the basename in `src/App.jsx`:

```javascript
<Router basename="/your-repo-name">
```

## 📦 Building for Production

Build the optimized production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🚀 Deployment to GitHub Pages

### Method 1: Automatic Deployment (Recommended)

This project includes a GitHub Actions workflow for automatic deployment.

1. **Push your code to GitHub:**

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photography-portfolio.git
git push -u origin main
```

2. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to **Pages** section
   - Under **Source**, select **GitHub Actions**

3. **Automatic deployment:**
   - Every push to the `main` branch will trigger an automatic build and deployment
   - Check the **Actions** tab to monitor deployment progress
   - Your site will be live at: `https://YOUR_USERNAME.github.io/photography-portfolio/`

### Method 2: Manual Deployment

Deploy manually using the gh-pages package:

```bash
npm run deploy
```

This will build your project and deploy it to the `gh-pages` branch.

## 🎯 Features Breakdown

### Home Page
- Fullscreen hero with parallax effects
- Animated tagline and call-to-action buttons
- Stats showcase (projects, clients, awards)
- Featured work preview grid
- Engaging CTA section

### Portfolio Page
- Dynamic masonry gallery layout
- Category filtering (All, Portraits, Events, Lifestyle, Fashion)
- Full-screen image modal with navigation
- Smooth animations and hover effects
- Lazy loading for performance

### About Page
- Personal story and bio section
- Core values showcase
- Behind-the-scenes photo gallery
- Artistic statement

### Services Page
- Detailed service offerings with pricing
- Feature lists for each service
- Custom package option
- Direct booking CTAs

### Contact Page
- Functional contact form (ready for backend integration)
- Contact information cards
- Social media links
- Availability status
- Success/error message handling

## 🔧 Advanced Configuration

### Integrate with a Contact Form Service

Replace the form submission logic in `src/pages/Contact.jsx` with your preferred service:

**Using Formspree:**

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  // Handle response...
}
```

**Using EmailJS:**

```bash
npm install @emailjs/browser
```

Follow [EmailJS documentation](https://www.emailjs.com/docs/) for setup.

### Add Google Analytics

Add to `index.html` before closing `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Add CMS for Gallery Management

Consider integrating with:
- **Contentful** - Headless CMS with great API
- **Sanity** - Structured content with real-time updates
- **Markdown** - Store gallery data in markdown files

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Troubleshooting

**Issue: Blank page after deployment**
- Check that the `base` URL in `vite.config.js` matches your repository name
- Ensure GitHub Pages is set to deploy from GitHub Actions

**Issue: Images not loading**
- Verify image paths are correct
- For local images, ensure they're in the `public` folder
- Check browser console for 404 errors

**Issue: Routing not working on GitHub Pages**
- This is normal for client-side routing on static hosts
- The included setup handles this automatically

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- UI framework by [Tailwind CSS](https://tailwindcss.com)

## 📞 Support

If you have questions or need help customizing:
- Open an issue on GitHub
- Check the documentation for each library used
- Review the code comments for guidance

---

**Built with ❤️ for photographers and creatives**

*Capture moments, share stories, inspire the world* ✨

