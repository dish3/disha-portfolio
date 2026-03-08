# Adding Skill Icons to Portfolio

## Skills Configuration

The portfolio now has a centralized skills configuration file at:
`src/config/skills.js`

## Current Skills List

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

## How to Add Skill Icons

### Step 1: Prepare Your Images

Create or download icon images for each skill:
- **Format**: PNG (with transparency recommended)
- **Size**: 512x512px or 1024x1024px recommended
- **Style**: Consistent style across all icons

### Step 2: Add Images to Project

Place your skill icon images in the `public/Textures/` folder:

```
public/Textures/
├── c.png
├── cpp.png
├── java.png
├── python.png
├── html.png
├── css.png
├── database.png
├── video.png
└── content.png
```

### Step 3: Update Components (Optional)

If you want to use these new textures instead of the baked textures:

#### For Mugs (Programming Languages)

Edit `src/Components/House/Mug.jsx`:

```javascript
import { useTexture } from '@react-three/drei'

export default function Mug(props) {
    // Load new skill textures
    const cppTexture = useTexture('./Textures/cpp.png')
    const javaTexture = useTexture('./Textures/java.png')
    const pythonTexture = useTexture('./Textures/python.png')
    const cTexture = useTexture('./Textures/c.png')

    return <>
      <mesh
        geometry={props.nodes.ReactMug.geometry}
        position={[0, 1, 0]}
      >
        <meshBasicMaterial map={cppTexture} map-flipY={false} />
      </mesh>

      <mesh
        geometry={props.nodes.ThreeJSMug.geometry}
        position={[0, 1, 0]}
      >
        <meshBasicMaterial map={javaTexture} map-flipY={false} />
      </mesh>

      <mesh        
        geometry={props.nodes.SymfonyMug.geometry}
        position={[0, 1, 0]}
      >
        <meshBasicMaterial map={pythonTexture} map-flipY={false} />
      </mesh>
      
      <mesh    
        geometry={props.nodes.BlenderMug.geometry}
        position={[0, 1, 0]}
      >
        <meshBasicMaterial map={cTexture} map-flipY={false} />
      </mesh>
    </>
}
```

#### For Soaps (Web & Database Skills)

Edit `src/Components/House/Soap.jsx`:

```javascript
import { useTexture } from '@react-three/drei'

export default function Soap(props) {
    const htmlTexture = useTexture('./Textures/html.png')
    const cssTexture = useTexture('./Textures/css.png')
    const dbmsTexture = useTexture('./Textures/database.png')
    const videoEditTexture = useTexture('./Textures/video-editing.png') // Optional

    return <>
        <mesh
            geometry={props.nodes.CssSoap.geometry}
            position={[0, 1, 0]}
        >
            <meshBasicMaterial map={cssTexture} map-flipY={false} />
        </mesh>

        <mesh
            geometry={props.nodes.HtmlSoap.geometry}
            position={[0, 1, 0]}
        >
            <meshBasicMaterial map={htmlTexture} map-flipY={false} />
        </mesh>

        <mesh
            geometry={props.nodes.JavascriptSoap.geometry}
            position={[0, 1, 0]}
        >
            <meshBasicMaterial map={videoEditTexture} map-flipY={false} />
        </mesh>

        <mesh
            geometry={props.nodes.PythonSoap.geometry}
            position={[0, 1, 0]}
        >
            <meshBasicMaterial map={dbmsTexture} map-flipY={false} />
        </mesh>
    </>
}
```

## Where to Get Skill Icons

### Free Icon Resources:
1. **DevIcon** - https://devicon.dev/
   - Free developer icons
   - Includes C, C++, Java, Python, HTML, CSS

2. **Simple Icons** - https://simpleicons.org/
   - Brand icons for technologies
   - SVG format (can convert to PNG)

3. **Flaticon** - https://www.flaticon.com/
   - Search for programming language icons
   - Free with attribution

4. **Icons8** - https://icons8.com/
   - Large collection of tech icons
   - Free with link back

### Creating Custom Icons:
- Use Figma, Canva, or Photoshop
- Keep consistent style (flat, 3D, gradient, etc.)
- Export as PNG with transparency
- Recommended size: 512x512px or 1024x1024px

## Current Texture Mapping

The portfolio currently uses these baked textures:

**Mugs (Kitchen):**
- C++ → ReactMugBaked.jpg
- Java → ThreejsMugBaked.jpg
- Python → SymfonyMugBaked.jpg
- C → BlenderMugBaked.jpg

**Soaps (Bathroom):**
- HTML → HtmlSoapBaked.jpg
- CSS → CssSoapBaked.jpg
- DBMS → PyhonSoapBaked.jpg
- Video Editing → JavascriptSoapBaked.jpg

## Testing After Adding Icons

1. Add your PNG files to `public/Textures/`
2. Update the component files (Mug.jsx and Soap.jsx)
3. Restart the dev server: `npm run dev`
4. Check the browser for any texture loading errors
5. Navigate through the house to see your new icons

## Troubleshooting

**Icons not showing:**
- Check file names match exactly (case-sensitive)
- Verify files are in `public/Textures/` folder
- Check browser console for loading errors
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

**Icons look wrong:**
- Adjust `map-flipY={false}` to `map-flipY={true}` if upside down
- Check image dimensions (should be square)
- Verify transparency is working

**Performance issues:**
- Optimize PNG file sizes (use TinyPNG or similar)
- Keep images under 500KB each
- Use appropriate resolution (1024x1024 max)

## Alternative: Using Planes Instead of 3D Objects

If you want to display icons as flat planes instead of on 3D objects:

```javascript
<mesh position={[x, y, z]}>
  <planeGeometry args={[0.5, 0.5]} />
  <meshBasicMaterial 
    map={skillTexture} 
    transparent 
    opacity={1}
  />
</mesh>
```

This approach is simpler and gives you more control over icon placement.

## Need Help?

Check the existing texture files in `public/Textures/` to see the format and naming convention used in the project.
