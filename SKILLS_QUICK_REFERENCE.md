# Skills Quick Reference

## Your Skills Array

```javascript
const skills = [
  { name: "C", icon: "c.png" },
  { name: "C++", icon: "cpp.png" },
  { name: "Java", icon: "java.png" },
  { name: "Python", icon: "python.png" },
  { name: "HTML", icon: "html.png" },
  { name: "CSS", icon: "css.png" },
  { name: "DBMS", icon: "database.png" },
  { name: "Video Editing", icon: "video.png" },
  { name: "Content Creation", icon: "content.png" }
];
```

## Files Created

1. **`src/config/skills.js`** - Centralized skills configuration
2. **`src/Components/SkillsDisplay.jsx`** - Example component for displaying skills
3. **`ADDING_SKILL_ICONS.md`** - Complete guide for adding skill icons

## Quick Setup (3 Steps)

### 1. Add Your Icon Images
Place PNG files in `public/Textures/`:
- c.png
- cpp.png
- java.png
- python.png
- html.png
- css.png
- database.png
- video.png
- content.png

### 2. Update Mug Component
Edit `src/Components/House/Mug.jsx` to use your new textures:

```javascript
const cppTexture = useTexture('./Textures/cpp.png')
const javaTexture = useTexture('./Textures/java.png')
const pythonTexture = useTexture('./Textures/python.png')
const cTexture = useTexture('./Textures/c.png')
```

### 3. Update Soap Component
Edit `src/Components/House/Soap.jsx` to use your new textures:

```javascript
const htmlTexture = useTexture('./Textures/html.png')
const cssTexture = useTexture('./Textures/css.png')
const dbmsTexture = useTexture('./Textures/database.png')
```

## Current Mapping

**Kitchen Mugs (Programming):**
- Mug 1 → C++
- Mug 2 → Java
- Mug 3 → Python
- Mug 4 → C

**Bathroom Soaps (Web/Database/Creative):**
- Soap 1 → CSS
- Soap 2 → HTML
- Soap 3 → Video Editing
- Soap 4 → DBMS

**Additional Creative Skill:**
- Content Creation (can be added as additional element or displayed in creative room)

## Where Icons Appear in Portfolio

1. **Kitchen Area** - Programming language mugs (C, C++, Java, Python)
2. **Bathroom Area** - Web/database soaps (HTML, CSS, DBMS)
3. **Text Labels** - Already updated in CameraScroll.jsx

## Icon Resources

**Quick Download:**
- DevIcon: https://devicon.dev/ (Best for programming languages)
- Simple Icons: https://simpleicons.org/ (Brand icons)
- Flaticon: https://www.flaticon.com/ (General icons)

**Recommended Specs:**
- Format: PNG with transparency
- Size: 512x512px or 1024x1024px
- Style: Consistent across all icons
- File size: Under 500KB each

## Testing

After adding icons:
```bash
# Restart dev server
npm run dev
```

Then check:
- ✅ Icons load without errors
- ✅ Icons appear on mugs/soaps
- ✅ Icons are right-side up
- ✅ Colors/transparency look good

## Need Custom Implementation?

The `SkillsDisplay.jsx` component shows how to:
- Loop through skills array
- Display icons dynamically
- Position them in a grid
- Add text labels

You can adapt this for any custom skill display in your portfolio!

---

**Current Status:** 
- ✅ Skills configuration created
- ✅ Text labels updated in portfolio
- ⏳ Waiting for PNG icon files
- ⏳ Component updates (when icons are ready)
