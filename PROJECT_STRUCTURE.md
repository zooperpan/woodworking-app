# Woodworking Projects Data Structure

## 📋 Overview

This is Step 1 of your woodworking portfolio website. We've created a structured way to store and manage your woodworking project data.

## 🗂️ Files Created

### 1. `/src/data/projects.json`
**What it is:** Your project database in JSON format

**JSON** (JavaScript Object Notation) is a way to store data that both humans and computers can read easily. Think of it as a structured text file with:
- `{}` curly braces = objects (things with properties)
- `[]` square brackets = arrays (lists of things)
- `"key": "value"` pairs to organize information

**Example Structure:**
```json
{
  "projects": [
    {
      "id": "unique-identifier",
      "title": "Project Name",
      "description": "What you made",
      "wood": "Type of wood",
      "dimensions": { ... },
      "images": [ ... ]
    }
  ]
}
```

### 2. `/src/types/project.ts`
**What it is:** TypeScript type definitions (the "blueprint" for your data)

**Why we need this:**
- **Type Safety:** Prevents bugs by catching errors before runtime
- **Autocomplete:** VS Code shows you what properties are available
- **Documentation:** Types describe what each field means

**Key Concept - Interface:**
An interface is like a contract that says "any project must have these properties":
```typescript
interface WoodworkingProject {
  id: string;        // Must be text
  title: string;     // Must be text
  timeInvested: number;  // Must be a number
}
```

### 3. `/src/lib/projects.ts`
**What it is:** Utility functions to read and manipulate project data

**Why we need this:**
Instead of copying the same code everywhere, we write it once here and reuse it.

**Common Patterns:**
- `getAllProjects()` - Get everything
- `getProjectById(id)` - Find one specific project
- `getProjectsByDate()` - Sort by date
- `getPrimaryImage(project)` - Extract the main photo

## 🎓 Key Concepts Explained

### 1. **Components of Each Project**

| Field | Type | Purpose | Example |
|-------|------|---------|---------|
| `id` | string | Unique identifier | `"oak-dining-table-2024"` |
| `title` | string | Display name | `"Oak Dining Table"` |
| `description` | string | Brief summary | `"A handcrafted dining table..."` |
| `story` | string | Longer narrative | `"This table was inspired by..."` |
| `wood` | string | Wood species | `"White Oak"` |
| `dimensions` | object | Size measurements | `{ length: 72, width: 36 }` |
| `dateCompleted` | string | Finish date | `"2024-09-15"` |
| `techniques` | array | Methods used | `["Dovetails", "Hand Planing"]` |
| `images` | array | Photo gallery | `[{ url: "...", alt: "..." }]` |
| `timeInvested` | number | Hours worked | `120` |
| `difficulty` | string | Skill level | `"Advanced"` |

### 2. **Why This Structure?**

**✅ Scalability:** Easy to add more projects by copying the structure

**✅ Flexibility:** Can filter by wood type, sort by date, search by technique

**✅ Large Photos:** Images are stored as arrays so you can have multiple high-res photos

**✅ Storytelling:** Both `description` (short) and `story` (long) fields for rich narratives

**✅ Professional:** Includes dimensions, techniques, and time tracking

### 3. **How Images Work**

```json
"images": [
  {
    "url": "/images/projects/oak-table-main.jpg",
    "alt": "Oak dining table in natural light",
    "isPrimary": true
  }
]
```

- `url`: Path to your image file (we'll add actual images later)
- `alt`: Description for screen readers (accessibility)
- `isPrimary`: Marks the hero/featured image (true) vs gallery images (false)

### 4. **Array Methods (JavaScript Magic)**

Arrays are lists, and JavaScript has powerful built-in functions:

```javascript
// FILTER - Keep only items that match
projects.filter(p => p.wood === "Oak")  // Only oak projects

// MAP - Transform each item
projects.map(p => p.title)  // Just the titles

// FIND - Get first match
projects.find(p => p.id === "my-id")  // One specific project

// SORT - Arrange in order
projects.sort((a, b) => a.title > b.title)  // Alphabetical

// REDUCE - Combine into single value
projects.reduce((sum, p) => sum + p.timeInvested, 0)  // Total hours
```

## 🚀 Next Steps

Now that we have the data structure, we can:

**Step 2:** Design the visual components (cards, gallery, detail pages)
**Step 3:** Create the homepage to display projects
**Step 4:** Build individual project detail pages
**Step 5:** Add navigation and filtering
**Step 6:** Style with your Japanese/Western aesthetic

## 💡 How to Add a New Project

Copy this template and fill it in:

```json
{
  "id": "your-project-name-2024",
  "title": "Your Project Name",
  "description": "Brief description here",
  "wood": "Type of Wood",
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
  "story": "The full story of this project...",
  "timeInvested": 0,
  "difficulty": "Beginner"
}
```

## 📚 Learning Resources

- **JSON:** https://www.json.org/
- **TypeScript:** https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html
- **Array Methods:** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

---

Ready for Step 2? Let me know when you want to start designing the visual components!
