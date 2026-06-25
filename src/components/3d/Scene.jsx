import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import FloatingParticles from './FloatingParticles';
import GlassObject from './GlassObject';

const Scene = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-indigo-50 to-blue-100">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <ambientLight intensity={1} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#blue" />

                    {/* Main Glass Object positioned to the right */}
                    <group position={[2, 0, 0]}>
                        <GlassObject />
                    </group>

                    {/* Background Elements */}
                    <FloatingParticles count={1000} />

                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        maxPolarAngle={Math.PI / 1.5}
                        minPolarAngle={Math.PI / 3}
                    />

                    <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.2} far={10} color="#000000" />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Scene;
