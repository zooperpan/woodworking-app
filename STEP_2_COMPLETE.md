# Step 2: Visual Components - Complete! 🎨

## What We Built

### 🎨 **1. Global Styles** (`src/app/globals.css`)
**Japanese/Western Aesthetic Implementation**

- **Color Palette**: Warm, natural tones inspired by wood and paper
  - Cream (#FAF8F3) - soft off-white background
  - Sand (#E8E3D6) - warm beige accents
  - Charcoal (#3A3731) - deep brown-black text
  - Walnut (#5D4E37) - rich brown for links/buttons
  - Oak (#B8956A) - warm tan highlights

- **Typography**: 
  - Crimson Pro (headings) - elegant serif
  - Lora (body text) - readable serif
  - Both loaded from Google Fonts

- **Spacing Philosophy**: Based on Japanese "ma" (negative space)
  - Generous padding and margins
  - Breathing room between elements
  - Visual hierarchy through spacing

- **Custom Utilities**:
  - `.section-spacing` - consistent vertical rhythm
  - `.content-container` - max-width with responsive padding
  - `.card-shadow` - subtle paper-like elevation
  - `.transition-smooth` - consistent animations

---

### 🃏 **2. ProjectCard Component** (`src/components/ProjectCard.tsx`)

**Purpose**: Display project preview in grid layout

**Features**:
- Large 4:3 aspect ratio image
- Hover effects (zoom image, color change)
- Minimal text: title, wood type, date
- Truncated description (2 lines max)
- Technique badges on desktop
- Links to project detail page

**Key Concepts**:
```tsx
// PROPS - Data passed into component
interface ProjectCardProps {
  project: WoodworkingProject;
}

// DESTRUCTURING - Extract props
function ProjectCard({ project }: ProjectCardProps) {
  // Component logic here
}
```

**Responsive Design**:
- Mobile: Full width cards
- Tablet (md): 2 columns
- Desktop (lg): 3 columns

---

### 🖼️ **3. ProjectGallery Component** (`src/components/ProjectGallery.tsx`)

**Purpose**: Interactive image viewer with navigation

**Features**:
- Large main image display
- Previous/Next arrow buttons
- Thumbnail navigation grid
- Keyboard support (arrow keys)
- Image counter (1 / 5)
- Smooth fade transitions

**Key Concepts - useState Hook**:
```tsx
'use client';  // Runs in browser (client-side)

const [selectedIndex, setSelectedIndex] = useState(0);
// selectedIndex = current value (which image is shown)
// setSelectedIndex = function to update it
// useState(0) = starts at 0 (first image)
```

**Interactivity**:
- Click arrows → navigate images
- Click thumbnails → jump to specific image
- Press arrow keys → navigate (accessibility)

---

### 📄 **4. ProjectDetail Component** (`src/components/ProjectDetail.tsx`)

**Purpose**: Full project page layout

**Layout Structure**:
```
┌─────────────────────────────────────┐
│  Back to Projects (sticky header)   │
├─────────────────┬───────────────────┤
│                 │                   │
│   Title         │  Specifications   │
│   Gallery       │  (sticky sidebar) │
│   Story         │  - Wood Type      │
│   Techniques    │  - Dimensions     │
│                 │  - Date           │
│                 │  - Time           │
└─────────────────┴───────────────────┘
```

**Features**:
- Sticky back button (always visible)
- Hero title and description
- Full ProjectGallery integration
- Story section (narrative)
- Technique badges
- Sticky specifications sidebar
- Semantic HTML (`<main>`, `<aside>`, `<article>`)

**Grid Layout**:
```tsx
// 1 column mobile, 3 columns desktop
grid-cols-1 lg:grid-cols-3

// Left column takes 2/3 width
lg:col-span-2
```

---

### 🏠 **5. Homepage** (`src/app/page.tsx`)

**Purpose**: Landing page with project grid

**Sections**:
1. **Hero Header**
   - Large title: "Handcrafted Woodwork"
   - Subtitle with philosophy
   - Stats: project count, hours, year

2. **Project Grid**
   - Maps over all projects
   - Displays ProjectCard for each
   - Responsive columns (1/2/3)

3. **Footer**
   - Simple copyright notice

**Server Component**:
```tsx
// No 'use client' = runs on server
const projects = getAllProjects();  // Direct function call!
// No useEffect, no loading states needed
```

---

### 🔗 **6. Dynamic Routes** (`src/app/projects/[id]/page.tsx`)

**Purpose**: Individual project pages

**How Dynamic Routes Work**:
```
URL: /projects/oak-dining-table-2024

File Structure:
src/app/
  └─ projects/
     └─ [id]/           ← Square brackets = dynamic!
        └─ page.tsx     ← This file handles ALL project URLs
```

**Key Functions**:

1. **The Page Component**:
```tsx
export default async function ProjectPage({ params }) {
  const { id } = await params;  // Get ID from URL
  const project = getProjectById(id);  // Fetch project
  if (!project) notFound();  // Show 404 if not found
  return <ProjectDetail project={project} />;
}
```

2. **generateStaticParams()** - Pre-build all project pages:
```tsx
export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map(p => ({ id: p.id }));
  // Creates HTML files at build time = super fast!
}
```

3. **generateMetadata()** - SEO for each project:
```tsx
export async function generateMetadata({ params }) {
  const project = getProjectById(id);
  return {
    title: `${project.title} | Portfolio`,
    description: project.description,
  };
}
```

---

### ❌ **7. 404 Not Found Page** (`src/app/not-found.tsx`)

**Purpose**: Friendly error page

**Features**:
- Large "404" display
- Helpful message (on-brand!)
- "Back to Projects" button
- Consistent styling

---

## 🎓 Key Concepts You Learned

### **React Fundamentals**

1. **Components** - Reusable UI building blocks
2. **Props** - Passing data to components
3. **Destructuring** - Extracting values: `{ project }`
4. **JSX** - HTML-like syntax in JavaScript
5. **Map** - Rendering lists from arrays

### **React Hooks**

6. **useState** - Managing changing data (state)
   ```tsx
   const [value, setValue] = useState(initialValue);
   ```

### **Next.js Features**

7. **Server Components** - Run on server (default)
8. **Client Components** - Run in browser (`'use client'`)
9. **File-based Routing** - Folders = URLs
10. **Dynamic Routes** - `[id]` = matches anything
11. **Static Generation** - Pre-build pages for speed
12. **Next.js Image** - Automatic optimization
13. **Next.js Link** - Fast client-side navigation

### **CSS & Styling**

14. **Tailwind Utility Classes** - `text-xl font-bold`
15. **Responsive Design** - `md:` and `lg:` prefixes
16. **CSS Grid** - Two-dimensional layouts
17. **Flexbox** - One-dimensional layouts
18. **CSS Variables** - `--variable-name` and `var(--name)`
19. **Hover Effects** - `hover:` prefix and `group`
20. **Transitions** - Smooth animations

### **JavaScript/TypeScript**

21. **Template Literals** - `` `string ${variable}` ``
22. **Arrow Functions** - `(param) => result`
23. **Array Methods** - `map`, `find`, `filter`
24. **Optional Chaining** - `object?.property`
25. **TypeScript Interfaces** - Type definitions
26. **Async/Await** - Handling promises

---

## 📁 Complete File Structure

```
woodworking-app/
├── src/
│   ├── app/
│   │   ├── projects/
│   │   │   └── [id]/
│   │   │       └── page.tsx          ← Dynamic project pages
│   │   ├── globals.css               ← Global styles
│   │   ├── layout.tsx                ← Root layout
│   │   ├── page.tsx                  ← Homepage
│   │   └── not-found.tsx             ← 404 page
│   ├── components/
│   │   ├── ProjectCard.tsx           ← Grid item
│   │   ├── ProjectGallery.tsx        ← Image viewer
│   │   └── ProjectDetail.tsx         ← Full page layout
│   ├── data/
│   │   └── projects.json             ← Project data
│   ├── lib/
│   │   └── projects.ts               ← Helper functions
│   └── types/
│       └── project.ts                ← TypeScript types
├── package.json
└── PROJECT_STRUCTURE.md
```

---

## 🎨 Design Principles Applied

✅ **Japanese Ma (Negative Space)**: Generous spacing, uncluttered layouts
✅ **Wabi-Sabi**: Natural, imperfect beauty in color choices
✅ **Western Readability**: Clear hierarchy, serif fonts
✅ **Photography Focus**: Large images, minimal text
✅ **Warm Palette**: Wood-inspired colors (cream, walnut, oak)
✅ **Responsive**: Works beautifully on all screen sizes

---

## 🚀 How to Run Your Project

```bash
# Install dependencies (if not already done)
npm install

# Run development server
npm run dev

# Open in browser
http://localhost:3000
```

---

## ⚠️ Current Limitations

1. **Images**: Using placeholder paths - you'll need to add actual photos
2. **JSON Data**: Currently static - could be moved to a CMS or database
3. **Filtering**: No filter/search functionality yet (could be Step 3!)
4. **Loading States**: Not needed now, but useful for larger datasets

---

## 🎯 What You Can Do Now

1. **Add Real Images**: Place photos in `public/images/projects/`
2. **Add More Projects**: Follow the template in `projects.json`
3. **Customize Colors**: Change values in `globals.css` `:root`
4. **Adjust Spacing**: Modify `--space-*` variables
5. **Change Fonts**: Replace Google Fonts imports
6. **Test Navigation**: Click through your projects!

---

## 🔜 Possible Next Steps (Future)

- **Step 3**: Add filtering by wood type, technique, difficulty
- **Step 4**: Add contact form or about page
- **Step 5**: Optimize images and deploy
- **Step 6**: Add blog/process posts
- **Step 7**: Analytics and performance monitoring

---

## 💡 Key Takeaways

**React is about composition**: Small components combine to make complex UIs

**Props flow down**: Data passes from parent to child components

**State is for change**: Use `useState` when values need to update

**Server vs Client**: Default to server components, use 'use client' when needed

**Tailwind is utility-first**: Build designs with small, single-purpose classes

**Next.js handles routing**: File structure defines your URLs automatically

**TypeScript catches errors**: Types make your code more reliable

---

Congratulations! You now have a fully functional, beautifully designed woodworking portfolio! 🎉🪵

The combination of React components, Next.js routing, and thoughtful design creates a professional, performant website that showcases your craft. Every line of code is documented to help you understand and extend it.

Ready to see it in action? Run `npm run dev` and visit `http://localhost:3000`!
