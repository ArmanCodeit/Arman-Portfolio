'use client';
import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

const Starfield = () => {
    const starsRef = useRef<THREE.Group>(null);
    const scrollY = useRef(0);
    const targetScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            targetScrollY.current = window.scrollY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useFrame((state, delta) => {
        if (starsRef.current) {
            // Smoothly interpolate current scroll towards target scroll
            scrollY.current = THREE.MathUtils.lerp(scrollY.current, targetScrollY.current, 0.05);

            // Base rotation
            starsRef.current.rotation.y -= delta * 0.02;
            starsRef.current.rotation.x -= delta * 0.01;

            // Add scroll-based rotation (parallex effect)
            starsRef.current.position.y = scrollY.current * 0.05;
            starsRef.current.rotation.z = scrollY.current * 0.0005;
        }
    });

    return (
        <group ref={starsRef}>
            <Stars 
                radius={100} 
                depth={50} 
                count={6000} 
                factor={4} 
                saturation={0.5} 
                fade 
                speed={1.5} 
            />
        </group>
    );
};

export default function UniverseBackground() {
    return (
        <div className="fixed inset-0 z-[-10] w-full h-full pointer-events-none">
            {/* Optional gradient to blend better with content */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a80] z-[1]"></div>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <color attach="background" args={['#020202']} />
                <Starfield />
            </Canvas>
        </div>
    );
}
