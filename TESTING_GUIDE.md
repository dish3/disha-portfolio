# Testing Your Portfolio

## Before You Start

Make sure you have Node.js installed on your system.

## Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser
# The terminal will show a URL like: http://localhost:5173
# Click it or copy-paste into your browser
```

## What to Test

### ✅ Visual Checks

1. **Loading Screen**
   - Should show a loading animation
   - Background should be dark (#0f0f0f)

2. **Initial View**
   - Title "Disha's Portfolio" in gold floating above
   - Modern dark ground plane
   - House in modern setting
   - Dark sky with modern lighting
   - No beach/island elements

3. **Scroll Through the House**
   - Scroll down slowly to move through the house
   - Camera should smoothly animate
   - Text should fade in as you approach each area

### ✅ Content Verification

As you scroll, verify these appear in order:

1. **Door opens** - You enter the house
2. **Kitchen mugs** - C++, Java, Python, C (in gold)
3. **Bathroom soaps** - DBMS, HTML, CSS, Video Editing (in gold)
4. **Creative Skills** - Large gold text
5. **Project** - Doctor Appointment System (C++)
6. **Education 1** - Bachelor of Engineering (Computer Engineering - Currently Pursuing)
7. **Education 2** - Diploma in Computer Engineering (S.H.H.J.B Polytechnic 2022-2025)
8. **Upstairs** - Camera moves to second floor
9. **Virtual Eye Project** - Python + C
10. **Colorful Tree** - C language project
11. **Video Editing** - @disha_belieber
12. **Soft Skills** - Creative, Problem Solver, Fast Learner
13. **TV Screen** - "Let's Connect!" message
14. **Social Icons** - 6 clickable icons appear

### ✅ Interactive Elements

Click each icon on the TV screen to verify links:

- **GitHub icon** → Opens https://github.com/dish3
- **X icon** → Opens https://x.com/dish_27b
- **LinkedIn icon** → Opens https://www.linkedin.com/in/disha-jain-d2358/
- **Instagram icon** → Opens https://www.instagram.com/djdish23/
- **YouTube icon** → Opens https://www.youtube.com/@disha_belieber
- **Email icon** → Opens email to dishajain2358@gmail.com

### ✅ Color Verification

Check these colors match the luxury theme:

- **Background**: Very dark (almost black)
- **Main text**: Gold (#d4af37)
- **Subtitle text**: White
- **Ground**: Dark gray modern floor
- **Sky**: Dark with modern lighting
- **No beach elements**: No palms, sand, or tropical water

### ✅ Mobile Testing

If testing on mobile:
- Camera should have wider field of view
- Touch scrolling should work smoothly
- All text should be readable
- Icons should be tappable

## Common Issues & Fixes

### Issue: White background instead of dark
**Fix**: Clear browser cache and refresh (Ctrl+F5 or Cmd+Shift+R)

### Issue: Text not appearing
**Fix**: Scroll slowly - text fades in as camera approaches

### Issue: Icons not clickable
**Fix**: Scroll all the way to the end until icons fully appear

### Issue: Performance is slow
**Fix**: 
- Close other browser tabs
- Try a different browser (Chrome recommended)
- Check if your GPU is being used

### Issue: Can't see anything
**Fix**: 
- Make sure JavaScript is enabled
- Check browser console for errors (F12)
- Try incognito/private mode

## Performance Tips

For best experience:
- Use Chrome, Firefox, or Edge (latest versions)
- Close unnecessary browser tabs
- Ensure good GPU performance
- Use a stable internet connection for first load

## Build for Production

When ready to deploy:

```bash
# Build optimized version
npm run build

# The output will be in the 'dist' folder
# Upload the contents of 'dist' to your web host
```

## Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Need Help?

If you encounter issues:
1. Check the browser console (F12) for error messages
2. Verify all files are present in the project
3. Make sure Node.js and npm are up to date
4. Try deleting `node_modules` and running `npm install` again

## Deployment Options

You can deploy this portfolio to:
- **Vercel** (recommended) - Free, automatic deployments
- **Netlify** - Free tier available
- **GitHub Pages** - Free for public repos
- **Your own hosting** - Upload the `dist` folder

Enjoy your portfolio! 🎉
