import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface IconProps {
    position: [number, number, number]
    color: string
    onClickPath: string
    label?: string
    navigate: (path: string) => void
}

function FloatingIcon({ position, color, onClickPath, children, navigate }: IconProps & { children: React.ReactNode }) {
    const meshRef = useRef<Mesh>(null)
    const [hovered, setHover] = useState(false)

    useFrame((state) => {
        if (!meshRef.current) return
        // Floating animation
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
        // Rotation animation
        meshRef.current.rotation.y += 0.01
        // Hover scale
        const targetScale = hovered ? 1.2 : 1
        meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale }, 0.1)
    })

    return (
        <group position={position}>
            <mesh
                ref={meshRef}
                onClick={(e) => {
                    e.stopPropagation()
                    navigate(onClickPath)
                }}
                onPointerOver={() => {
                    document.body.style.cursor = 'pointer'
                    setHover(true)
                }}
                onPointerOut={() => {
                    document.body.style.cursor = 'auto'
                    setHover(false)
                }}
            >
                {children}
                <meshStandardMaterial color={hovered ? 'hotpink' : color} metalness={0.5} roughness={0.2} />
            </mesh>
            {/* Simple Text Label could be added here with <Text> from drei if needed, 
          but for now we keep it simple geometry */}
        </group>
    )
}

export const HomeIcon3D = (props: Omit<IconProps, 'children'>) => (
    <FloatingIcon {...props}>
        <boxGeometry args={[1, 1, 1]} />
    </FloatingIcon>
)

export const LoginIcon3D = (props: Omit<IconProps, 'children'>) => (
    <FloatingIcon {...props}>
        <sphereGeometry args={[0.6, 32, 32]} />
    </FloatingIcon>
)

export const CourtsIcon3D = (props: Omit<IconProps, 'children'>) => (
    <FloatingIcon {...props}>
        <torusGeometry args={[0.5, 0.2, 16, 100]} />
    </FloatingIcon>
)
