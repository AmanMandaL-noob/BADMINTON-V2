import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, Environment } from '@react-three/drei'
import { useLocation, useNavigate } from 'react-router-dom'
import ThreeRouting from './ThreeRouting'
import { HomeIcon3D, LoginIcon3D, CourtsIcon3D } from './Icons3D'

export default function Scene() {
    const location = useLocation()
    const navigate = useNavigate()

    return (
        <Canvas
            className="canvas-3d"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 0,
                pointerEvents: 'auto', // Allow clicking on 3D objects
            }}
        >
            <Suspense fallback={null}>
                {/* Environment and Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Environment preset="city" />

                {/* 3D Routing Controller */}
                <ThreeRouting route={location.pathname} />

                {/* 3D Icons positioned in the scene acting as navigation anchors or just decoration */}
                {/* These locations correspond roughly to where the camera might look */}
                <HomeIcon3D position={[0, -1, 0]} color="#4F46E5" onClickPath="/" label="Home" navigate={navigate} />
                <LoginIcon3D position={[2, 0, 0]} color="#ec4899" onClickPath="/login" label="Login" navigate={navigate} />
                <CourtsIcon3D position={[-2, 0, 0]} color="#8b5cf6" onClickPath="/courts" label="Courts" navigate={navigate} />

                {/* Controls (optional, maybe restricted) */}
                {/* <OrbitControls enableZoom={false} /> */}
            </Suspense>
        </Canvas>
    )
}
