import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ThreeRoutingProps {
    route: string
}

export default function ThreeRouting({ route }: ThreeRoutingProps) {
    // const { pathname } = useLocation() // removed hook usage inside Canvas
    const pathname = route

    // Target position and loop for smooth animation
    const targetPosition = useRef(new THREE.Vector3(0, 0, 10))
    const targetLookAt = useRef(new THREE.Vector3(0, 0, 0))

    useEffect(() => {
        switch (pathname) {
            case '/':
                // Home View: Standard front view
                targetPosition.current.set(0, 0, 10)
                targetLookAt.current.set(0, 0, 0)
                break
            case '/login':
            case '/signup':
                // Login View: Zoomed in and slightly angled
                targetPosition.current.set(5, 2, 5)
                targetLookAt.current.set(2, 0, 0)
                break
            case '/courts':
            case '/dashboard':
                // Courts View: Top-down or wide view
                targetPosition.current.set(0, 5, 8)
                targetLookAt.current.set(0, 0, 0)
                break
            default:
                // Detail views (e.g. /courts/:id)
                if (pathname.startsWith('/courts/')) {
                    targetPosition.current.set(-5, 2, 5)
                    targetLookAt.current.set(0, 0, 0)
                }
                break
        }
    }, [pathname])

    useFrame((state) => {
        // Smoothly interpolate camera position
        state.camera.position.lerp(targetPosition.current, 0.05)

        // Smoothly interpolate lookAt (requires a bit more manual work or OrbitControls updates)
        // For simplicity, we just look at the target for now. 
        // A more advanced setup would interpolate the quaternion or lookAt vector.
        state.camera.lookAt(targetLookAt.current)
    })

    return null
}
