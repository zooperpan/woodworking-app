# 🚀 Quick Start Guide

## You're Ready to Run Your Woodworking Portfolio!

### Start the Development Server

```bash
npm run dev
```

Then open your browser to: **http://localhost:3000**

---

## 📸 Next: Add Your Images

Your project references images that don't exist yet. Here's how to add them:

### 1. Create the images folder:
```
public/
  └── images/
      └── projects/
          ├── oak-table-main.jpg
          ├── oak-table-detail.jpg
          ├── oak-table-grain.jpg
          ├── walnut-box-main.jpg
          ├── walnut-box-dovetails.jpg
          └── cherry-shelf-main.jpg
```

### 2. Add your photos
- Place high-quality JPG or PNG files in `public/images/projects/`
- Use the filenames from `projects.json`
- Images will be automatically optimized by Next.js!

### 3. Or use placeholder images (for testing)
Update `src/data/projects.json` to use placeholder services:
```json
"url": "https://placehold.co/800x600/FAF8F3/3A3731?text=Oak+Table"
```

---

## ✅ What Works Right Now

- ✨ **Homepage** - Grid of all projects
- 🔗 **Navigation** - Click any project to see details
- 🖼️ **Image Gallery** - Navigate with arrows or thumbnails
- 📱 **Responsive** - Works on mobile, tablet, desktop
- 🎨 **Beautiful Design** - Warm, natural aesthetic
- ⚡ **Fast** - Static generation for instant loads

---

## 🎨 Customize Your Design

### Change Colors
Edit `src/app/globals.css`:
```css
:root {
  --cream: #YOUR_COLOR;
  --walnut: #YOUR_COLOR;
  /* etc. */
}
```

### Change Fonts
Edit `src/app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

:root {
  --font-serif: 'Your Font', serif;
}
```

### Adjust Spacing
Edit `src/app/globals.css`:
```css
:root {
  --space-xl: 8rem;  /* More generous spacing */
}
```

---

## 📝 Add More Projects

Edit `src/data/projects.json` and copy this template:

```json
{
  "id": "your-project-slug",
  "title": "Project Name",
  "description": "Brief description",
  "wood": "Wood Type",
  "dimensions": {
    "length": 0,
    "width": 0,
    "height": 0,
    "unit": "inches"
  },
  "dateCompleted": "2024-10-22",
  "techniques": ["Technique 1", "Technique 2"],
  "images": [
    {
      "url": "/images/projects/your-image.jpg",
      "alt": "Description of image",
      "isPrimary": true
    }
  ],
  "story": "The full story...",
  "timeInvested": 0,
  "difficulty": "Beginner"
}
```

---

## 🐛 Troubleshooting

### Port already in use?
```bash
# Kill the process on port 3000 (Windows PowerShell)
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force

# Or use a different port
npm run dev -- -p 3001
```

### CSS not updating?
- Hard refresh: `Ctrl + Shift + R` (Windows)
- Or clear browser cache

### Images not showing?
- Check file paths match exactly (case-sensitive!)
- Make sure images are in `public/images/projects/`
- Try using absolute URLs first for testing

---

## 📚 Documentation Reference

- **Step 1 Overview**: `PROJECT_STRUCTURE.md`
- **Step 2 Overview**: `STEP_2_COMPLETE.md`
- **This Guide**: `QUICK_START.md`

---

## 🎯 Common Tasks

### Build for production:
```bash
npm run build
npm start
```

### Check for errors:
```bash
npm run lint
```

### Format code:
Install Prettier extension in VS Code for auto-formatting

---

## 💡 Tips

1. **Save often** - Next.js auto-reloads on file changes
2. **Open DevTools** - F12 to see console errors
3. **Use VS Code** - IntelliSense shows available props
4. **Read comments** - Every file has detailed explanations
5. **Experiment** - Change values and see what happens!

---

## 🎉 You're All Set!

Run `npm run dev` and start building your portfolio!

Questions? Check the detailed comments in each component file.

Happy woodworking (and coding)! 🪵✨
