import { useTexture } from '@react-three/drei'
import { skills } from '../config/skills'

/**
 * Example component showing how to dynamically display skills
 * This is a reference implementation - not currently used in the portfolio
 */
export default function SkillsDisplay() {
    // Example: Load textures dynamically (when you have the actual PNG files)
    // const textures = useTexture(
    //     skills.map(skill => `./Textures/${skill.icon}`)
    // )

    return (
        <group>
            {/* Example: Display skills as a grid of planes */}
            {skills.map((skill, index) => {
                const x = (index % 4) * 0.6 - 0.9 // 4 columns
                const y = Math.floor(index / 4) * -0.6 + 1 // Rows
                
                return (
                    <group key={skill.name} position={[x, y, 0]}>
                        {/* Skill icon plane */}
                        <mesh>
                            <planeGeometry args={[0.5, 0.5]} />
                            <meshBasicMaterial 
                                color="#d4af37" 
                                transparent 
                                opacity={0.8}
                            />
                        </mesh>
                        
                        {/* Skill name text */}
                        {/* Uncomment when you want to add text labels
                        <Text
                            position={[0, -0.35, 0]}
                            fontSize={0.08}
                            color="#ffffff"
                        >
                            {skill.name}
                        </Text>
                        */}
                    </group>
                )
            })}
        </group>
    )
}

/**
 * Usage in your scene:
 * 
 * import SkillsDisplay from './Components/SkillsDisplay'
 * 
 * <SkillsDisplay position={[x, y, z]} rotation={[0, Math.PI/2, 0]} />
 */
