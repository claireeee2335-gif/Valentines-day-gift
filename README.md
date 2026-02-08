# 💕 Valentine's Day Special Website

A beautiful, interactive Valentine's Day website with loading animations, cute characters, and an openable envelope with a love letter!

## 🌟 Features

- **Loading Screen**: Cute animated star with a progress bar
- **Valentine Page**: "Will You Be My Valentine?" with adorable bunny and otter characters
- **Interactive Envelope**: Click to open and reveal a heartfelt love letter
- **Floating Hearts**: Animated hearts throughout the website
- **Sparkle Effects**: Mouse movement creates magical sparkles
- **Secret Easter Egg**: Type "iloveyou" anywhere to reveal a secret message!
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop

## 📁 Files Included

- `index.html` - Main HTML structure
- `styles.css` - All styling and animations
- `script.js` - Interactive functionality

## 🚀 How to Deploy on Vercel

### Method 1: Using Vercel Website (Easiest!)

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com)
   - Click "New Repository"
   - Name it something like `valentine-surprise`
   - Make it Public
   - Don't add README, .gitignore, or license
   - Click "Create Repository"

2. **Upload Your Files**
   - Click "uploading an existing file"
   - Drag and drop all three files: `index.html`, `styles.css`, `script.js`
   - Scroll down and click "Commit changes"

3. **Deploy on Vercel**
   - Go to [Vercel](https://vercel.com)
   - Sign up/Login (you can use your GitHub account)
   - Click "Add New" → "Project"
   - Click "Import" next to your GitHub repository
   - Click "Deploy"
   - Wait 30 seconds - Done! 🎉

4. **Share the Link**
   - Copy the URL (will be something like: `valentine-surprise.vercel.app`)
   - Send it to your boyfriend!

### Method 2: Using Vercel CLI (For Advanced Users)

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to your project folder
cd your-project-folder

# Deploy
vercel
```

## 🎨 Customization Ideas

Want to personalize it even more? You can edit:

### In `index.html`:

**Line 107-116**: Change the love letter content to your own words!

```html
<p>Hey handsome! 💖</p>
<p>Your personalized message here...</p>
```

**Line 118**: Update the birthday message

```html
<p>Happy early birthday, my love! I can't wait to celebrate YOU on the 20th! 🎂</p>
```

**Line 119**: Change the signature

```html
<p class="signature">Forever yours,<br>Your Name 💗</p>
```

### In `styles.css`:

**Change colors**: Search for `#e91e8c` (pink) and `#c2185b` (dark pink) to change the main color scheme

**Change background**: Search for `background: linear-gradient` to modify backgrounds

### In `script.js`:

**Line 5**: Change loading time (currently 3 seconds)

```javascript
setTimeout(() => {
    // code
}, 3000); // Change 3000 to desired milliseconds
```

## 💝 Special Features

1. **Floating Hearts**: Automatically generated hearts float around
2. **Sparkle Trail**: Move your mouse to create sparkles ✨
3. **Easter Egg**: Type "iloveyou" anywhere on the website for a surprise!
4. **Smooth Animations**: Everything is beautifully animated
5. **Mobile Friendly**: Looks great on all devices

## 🎁 Perfect For

- Valentine's Day surprises
- Birthday gifts
- Anniversary celebrations
- Just because you love them!

## 📱 Works On

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Mobile (iOS Safari, Android Chrome)
- ✅ Tablet (iPad, Android tablets)

## 🐛 Troubleshooting

**Issue**: Website not loading after deployment
- **Solution**: Make sure `index.html` is in the root folder, not in a subfolder

**Issue**: Animations not working
- **Solution**: Ensure all three files (HTML, CSS, JS) are uploaded and linked correctly

**Issue**: Hearts or characters not showing
- **Solution**: Clear browser cache and refresh (Ctrl+F5 or Cmd+Shift+R)

## 💌 Made with Love

Created with warmth, care, and growing feelings ♡

Enjoy your special Valentine surprise! 💕
