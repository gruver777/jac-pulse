# JACPulse Website

A sophisticated, high-end React website blending dance artistry with wellness luxury for JAC Dance Company and Pulse Labs Wellness Center.

## 🎭 Overview

JACPulse represents the union of two premier facilities:

- **JAC Dance Company**: Pre-professional dance training with programs ranging from full-time conservatory to à la carte classes
- **Pulse Labs**: Cutting-edge wellness and longevity center offering Pilates, fitness, advanced therapies, and sports medicine

## ✨ Features

### Design Elements

- **Sophisticated Aesthetic**: Editorial/refined tone with dark stone palette and warm gold accents
- **Dual Color System**: 
  - Stone grays for JAC Dance section
  - Amber/gold tones for Pulse Labs
- **Typography**: Cormorant Garamond (display) and Outfit (body)
- **Glass-morphism Effects**: Modern card designs with subtle gradients
- **Fully Responsive**: Optimized for mobile, tablet, and desktop

### JAC Dance Section

- **About**: Founder story and mission statement
- **Training Programs**: 
  - Full-Time Conservatory
  - Partial Enrollment
  - Young JAC
- **Class Schedule**: À la carte daily classes (Ballet, Contemporary, Conditioning, Pilates)
- **Faculty**: Featuring Holly Gruver and guest master teachers
- **Performances**: WGRUV Dance Company 2026 season
- **Audition Registration**: Comprehensive modal form for 2026-2027 season

### Pulse Labs Section

- **Pilates & Fitness**:
  - Reformer Pilates
  - Mat Pilates
  - Dynamic Stretching
  
- **Wellness Therapies**:
  - Red Light Therapy
  - Vibration Plate
  - Infrared Sauna
  - Cold Plunge
  
- **Nutrition & Wellness**: Consultation services
- **Physiotherapy**: Sports medicine and movement analysis

### Technical Features

- ⚛️ **React 18** with modern hooks
- ⚡ **Vite** for lightning-fast development and optimized builds
- 🎨 Smooth scroll navigation
- 📱 Responsive mobile menu
- 🎭 Dropdown menus for JAC and Pulse Labs sections
- 📝 Functional audition registration modal with form validation
- ✨ Elegant animations and hover effects
- 📌 Sticky navigation with scroll effects

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server (opens automatically at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### First Time Setup

If you just cloned this repository:

```bash
cd jac-pulse
npm install
npm run dev
```

Your browser will automatically open to `http://localhost:3000` and the site will have hot-module reloading (instant updates when you save files).

## 📁 Project Structure

```
jac-pulse/
├── public/             # Static assets (if needed)
├── src/
│   ├── App.jsx        # Main React component
│   ├── App.css        # All styles
│   └── main.jsx       # React entry point
├── dist/              # Production build output (auto-generated)
├── index.html         # Vite HTML template
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
├── index-old.html     # Original static HTML (backup)
└── README.md          # This file
```

## 🎨 Color Palette

### JAC Dance Colors
- Dark: `#1a1a1a`
- Stone: `#4a4a4a`
- Slate: `#6b6b6b`
- Light Stone: `#9a9a9a`
- Accent: `#d4d4d4`

### Pulse Labs Colors
- Dark: `#2a1810`
- Bronze: `#8b5a3c`
- Amber: `#c98d5a`
- Gold: `#d4a574`
- Light Gold: `#e8c9a8`

## 📱 Responsive Breakpoints

- Desktop: `> 968px`
- Tablet: `640px - 968px`
- Mobile: `< 640px`

## 🛠️ Customization

### Update Content

1. **Contact Information**: Search for `[Address Line 1]` and `(XXX) XXX-XXXX` to replace with actual details
2. **Class Schedule**: Edit the schedule table data in the `<tbody>` section
3. **Performance Dates**: Update the performance items with real 2026 season information
4. **Images**: Replace emoji placeholders with actual images by updating the `faculty-image` and `card-icon` elements

### Styling

All styles are contained within the `<style>` tag in `index.html`. Key sections:

- `:root` variables for colors
- `.hero` for homepage
- `.jac-section` for JAC styling
- `.pulse-section` for Pulse Labs styling
- Media queries at the bottom for responsive design

### Forms

Forms currently use JavaScript alerts for submission. To connect to a backend:

1. Replace `handleAuditionForm()` and `handleContactForm()` functions
2. Add fetch/axios calls to your API endpoint
3. Update success/error handling

Example:

```javascript
async function handleAuditionForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch('/api/auditions', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            alert('Application submitted successfully!');
            closeAuditionModal();
        }
    } catch (error) {
        alert('Error submitting application. Please try again.');
    }
}
```

## 🚀 Deployment

### Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Netlify](https://netlify.com)
3. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

Or use the Netlify CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Vercel auto-detects Vite settings

Or use the Vercel CLI:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "vite build && gh-pages -d dist"

# Deploy
npm run deploy
```

**Note**: For GitHub Pages, you may need to update `vite.config.js` to set the base path:

```js
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `dist/` folder to your hosting provider
3. Ensure your server serves `index.html` for all routes

## 🛠️ Tech Stack

- **React 18.2** - Modern UI library
- **Vite 5.0** - Next-generation frontend tooling
- **CSS3** - Custom properties (CSS variables) for theming
- **Google Fonts** - Cormorant Garamond & Outfit

## 📦 Dependencies

### Production
- `react` - UI library
- `react-dom` - React DOM rendering

### Development
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React plugin for Vite
- `eslint` - Code linting (optional)

## 🔧 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is for JACPulse. All rights reserved.

## 💬 Support

For questions or customization requests, please contact the development team.

---

**Built with ❤️ for JACPulse - Where artistry meets optimal performance**
