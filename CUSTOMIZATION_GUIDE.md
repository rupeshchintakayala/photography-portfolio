# 🎨 Customization Guide

This guide will help you personalize your photography portfolio to match your brand and style.

## 🔧 Quick Start Checklist

- [ ] Update brand name and logo
- [ ] Change hero tagline and description
- [ ] Add your gallery images
- [ ] Update About page with your bio
- [ ] Customize services and pricing
- [ ] Update contact information
- [ ] Modify color scheme (optional)
- [ ] Connect contact form to backend
- [ ] Add your social media links
- [ ] Update repository name in configs

## 1. Brand Identity

### Logo & Site Name

**File:** `src/components/Navigation.jsx` and `src/components/Footer.jsx`

Replace "LensCraft" with your brand name:

```jsx
<span className="text-xl font-display font-bold text-gradient">
  Your Brand Name
</span>
```

### Favicon

Replace `public/camera-icon.svg` with your own logo/icon.

### Page Title & Meta Description

**File:** `index.html`

```html
<title>Your Name - Photography Portfolio</title>
<meta name="description" content="Your custom description here" />
```

## 2. Home Page Content

**File:** `src/pages/Home.jsx`

### Hero Section

Update the tagline:

```jsx
<h1>
  Your Custom
  <br />
  <span className="text-gradient">Headline Here</span>
</h1>
```

Update the description:

```jsx
<p>
  Your unique value proposition and description of your photography style.
</p>
```

### Background Image

Replace the hero background image URL:

```jsx
<div className="absolute inset-0 bg-[url('YOUR_IMAGE_URL')] bg-cover bg-center opacity-20 dark:opacity-10" />
```

### Stats Section

Update your numbers:

```jsx
const stats = [
  { icon: FiCamera, label: 'Projects', value: 'YOUR_NUMBER' },
  { icon: FiUsers, label: 'Happy Clients', value: 'YOUR_NUMBER' },
  { icon: FiAward, label: 'Awards', value: 'YOUR_NUMBER' },
]
```

## 3. Portfolio Gallery

**File:** `src/pages/Portfolio.jsx`

### Add Your Images

Replace the `galleryImages` array with your own images:

```jsx
const galleryImages = [
  { 
    id: 1, 
    category: 'portraits', 
    src: 'https://your-image-url.com/image1.jpg',
    title: 'Your Project Title' 
  },
  // Add all your images...
]
```

### Using Local Images

1. Create folder: `public/gallery/`
2. Add your images to this folder
3. Reference them in the code:

```jsx
src: '/photography-portfolio/gallery/image-name.jpg'
```

> **Note:** Update `/photography-portfolio/` to match your repository name.

### Customize Categories

Modify the categories array:

```jsx
const categories = ['all', 'your-category-1', 'your-category-2', 'etc']
```

Then update your image objects to use these categories.

## 4. About Page

**File:** `src/pages/About.jsx`

### Your Story Section

Replace the bio paragraphs with your own story:

```jsx
<p className="text-gray-600 dark:text-gray-400 leading-relaxed">
  Your story here...
</p>
```

### Profile Image

Replace the main portrait image:

```jsx
<img
  src="YOUR_PROFILE_IMAGE_URL"
  alt="Your Name"
  className="relative rounded-2xl shadow-2xl w-full"
/>
```

### Core Values

Customize the values array:

```jsx
const values = [
  {
    icon: YourIcon,
    title: 'Your Value',
    description: 'Description of your value.',
  },
  // Add more values...
]
```

### Artistic Statement

Update the quote:

```jsx
<blockquote>
  "Your personal artistic statement or philosophy here."
</blockquote>
```

### Behind The Scenes

Replace BTS images in the array:

```jsx
const btsImages = [
  'your-bts-image-1.jpg',
  'your-bts-image-2.jpg',
  'your-bts-image-3.jpg',
]
```

## 5. Services & Pricing

**File:** `src/pages/Services.jsx`

### Update Services

Modify the services array:

```jsx
const services = [
  {
    icon: FiUser,
    title: 'Your Service Name',
    description: 'Service description',
    features: [
      'Feature 1',
      'Feature 2',
      // Add your features...
    ],
    price: 'Starting at $XXX',
    color: 'from-neon-blue to-cyan-400',
  },
  // Add more services...
]
```

### Pricing Strategy

Options for displaying prices:
- Exact pricing: `'Starting at $299'`
- Range pricing: `'$299 - $599'`
- Custom pricing: `'Custom Quote'`
- Contact only: `'Contact for Pricing'`

## 6. Contact Page

**File:** `src/pages/Contact.jsx`

### Contact Information

Update your contact details:

```jsx
const contactInfo = [
  {
    icon: FiMail,
    title: 'Email',
    value: 'your-email@example.com',
    link: 'mailto:your-email@example.com',
  },
  {
    icon: FiPhone,
    title: 'Phone',
    value: '+1 (XXX) XXX-XXXX',
    link: 'tel:+1XXXXXXXXXX',
  },
  {
    icon: FiMapPin,
    title: 'Location',
    value: 'Your City, State',
    link: null,
  },
]
```

### Social Media Links

Update your social profiles:

```jsx
const socialLinks = [
  { 
    icon: FiInstagram, 
    href: 'https://instagram.com/your_username', 
    label: 'Instagram' 
  },
  // Update other links...
]
```

### Contact Form Integration

To connect the form to a backend service, modify the `handleSubmit` function:

**Option 1: Formspree (Easiest)**

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your form ID
3. Update the code:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)
  
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    
    if (response.ok) {
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } else {
      setSubmitStatus('error')
    }
  } catch (error) {
    setSubmitStatus('error')
  } finally {
    setIsSubmitting(false)
  }
}
```

**Option 2: EmailJS**

1. Install EmailJS: `npm install @emailjs/browser`
2. Sign up at [emailjs.com](https://www.emailjs.com/)
3. Follow their React integration guide

### Availability Status

Update your availability:

```jsx
<p className="text-gray-600 dark:text-gray-400 relative z-10">
  Currently accepting new projects for 2025. Response time: 24-48 hours.
</p>
```

## 7. Color Scheme

**File:** `tailwind.config.js`

### Primary Colors

Customize the neon accent colors:

```js
colors: {
  neon: {
    blue: '#00f0ff',     // Your primary color
    purple: '#b794f4',   // Your secondary color
    pink: '#ff006e',     // Your accent color
    green: '#00ff9f',    // Your success color
  },
}
```

### Typography

Change fonts (update `index.html` Google Fonts link too):

```js
fontFamily: {
  sans: ['Your Sans Font', 'system-ui', 'sans-serif'],
  display: ['Your Display Font', 'sans-serif'],
}
```

## 8. Footer Content

**File:** `src/components/Footer.jsx`

Update copyright and tagline:

```jsx
<p className="text-sm text-gray-600 dark:text-gray-400">
  © {new Date().getFullYear()} Your Name. All rights reserved.
</p>
```

## 9. Configuration for Deployment

### Repository Name

If your repository name is different from `photography-portfolio`:

**File:** `vite.config.js`
```js
base: '/your-repo-name/',
```

**File:** `src/App.jsx`
```jsx
<Router basename="/your-repo-name">
```

**File:** `package.json`
```json
"homepage": "https://your-username.github.io/your-repo-name"
```

## 10. Advanced Customizations

### Add More Pages

1. Create new page component in `src/pages/`
2. Add route in `src/App.jsx`:

```jsx
<Route path="/new-page" element={<NewPage />} />
```

3. Add navigation link in `src/components/Navigation.jsx`:

```jsx
{ name: 'New Page', path: '/new-page' }
```

### Modify Animations

All animations use Framer Motion. Adjust parameters:

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ 
    duration: 0.8,     // Animation duration
    delay: 0.2,        // Delay before animation starts
  }}
>
```

### Customize Cursor Effect

**File:** `src/components/CustomCursor.jsx`

Disable cursor (if you prefer default):
- Comment out `<CustomCursor />` in `src/App.jsx`

Customize cursor colors:
```jsx
className="custom-cursor ... bg-your-color"
```

## 11. SEO Optimization

### Add Meta Tags

**File:** `index.html`

```html
<meta property="og:title" content="Your Name - Photography Portfolio" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="URL to your preview image" />
<meta property="og:url" content="https://your-site-url.com" />
<meta name="twitter:card" content="summary_large_image" />
```

### Add Structured Data

Add JSON-LD schema markup in `index.html` for better SEO.

## 12. Performance Tips

### Optimize Images

- Use modern formats (WebP, AVIF)
- Compress images before uploading
- Use appropriate sizes (max 1920px width for hero images)
- Consider using a CDN

### Lazy Loading

Images already use lazy loading:
```jsx
loading="lazy"
```

## 📞 Need Help?

- Review the main README.md for technical setup
- Check component comments for inline documentation
- Refer to library documentation:
  - [Tailwind CSS Docs](https://tailwindcss.com/docs)
  - [Framer Motion Docs](https://www.framer.com/motion/)
  - [React Router Docs](https://reactrouter.com/)

---

**Happy Customizing! 🎨**

