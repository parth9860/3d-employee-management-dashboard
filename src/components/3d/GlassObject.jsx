import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const GlassObject = () => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            // Slower rotation for less per-frame update stress
            mesh.current.rotation.x = state.clock.getElapsedTime() * 0.1;
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.15;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
            <mesh ref={mesh} scale={2}>
                {/* Reduced geometry segments for performance */}
                <torusKnotGeometry args={[1, 0.3, 100, 16]} />
                <MeshTransmissionMaterial
                    backside
                    samples={2} // Reduced samples significantly (was 4)
                    resolution={512} // Lower resolution for transmission buffer
                    thickness={0.2}
                    chromaticAberration={0.5}
                    anisotropy={0.5}
                    distortion={0.2}
                    distortionScale={0.3}
                    temporalDistortion={0.05}
                    iridescence={0.5}
                    iridescenceIOR={1}
                    iridescenceThicknessRange={[0, 1400]}
                    transmission={0.9}
                    roughness={0.1}
                    metalness={0.1}
                    color="#a5b4fc"
                />
            </mesh>
        </Float>
    );
};

export default GlassObject;
