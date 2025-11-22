import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, Center } from '@react-three/drei';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader';
import { meatParts } from '../data/parts';

const ExtrudedPart = ({ part, isSelected, onSelect }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    const shapes = useMemo(() => {
        if (!part.d) return null;
        const loader = new SVGLoader();
        // SVGLoader.parse expects SVG markup, not just path data
        const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${part.d}" /></svg>`;
        const data = loader.parse(svgMarkup);
        if (!data.paths || data.paths.length === 0) return null;

        const allShapes = [];
        data.paths.forEach((path) => {
            const pathShapes = path.toShapes(true);
            allShapes.push(...pathShapes);
        });
        return allShapes;
    }, [part.d]);

    if (!shapes || shapes.length === 0) return null;

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle breathing animation for selected part
            if (isSelected) {
                meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, 20, 0.1);
            } else {
                meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, hovered ? 10 : 0, 0.1);
            }
        }
    });

    return (
        <mesh
            ref={meshRef}
            onClick={(e) => {
                e.stopPropagation();
                onSelect(part.id);
            }}
            onPointerOver={() => {
                document.body.style.cursor = 'pointer';
                setHovered(true);
            }}
            onPointerOut={() => {
                document.body.style.cursor = 'auto';
                setHovered(false);
            }}
            rotation={[Math.PI, 0, 0]} // Flip to match SVG coordinate system
        >
            <extrudeGeometry
                args={[
                    shapes,
                    {
                        depth: 20,
                        bevelEnabled: true,
                        bevelThickness: 2,
                        bevelSize: 2,
                        bevelSegments: 5,
                    },
                ]}
            />
            <meshStandardMaterial
                color={isSelected ? '#d4af37' : hovered ? '#555' : '#2a2a2a'}
                emissive={isSelected ? '#d4af37' : '#000'}
                emissiveIntensity={isSelected ? 0.5 : 0}
                roughness={0.3}
                metalness={0.8}
            />
        </mesh>
    );
};

const Cow3D = ({ onSelectPart, selectedPartId }) => {
    return (
        <div className="w-full h-[600px] relative">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 600]} fov={50} />
                <ambientLight intensity={1} />
                <spotLight position={[100, 100, 100]} angle={0.15} penumbra={1} intensity={2} castShadow />
                <pointLight position={[-100, -100, -100]} intensity={1} color="#d4af37" />

                {/* Debug Helpers Removed */}

                <Center>
                    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                        <group>
                            {meatParts.map((part) => (
                                <ExtrudedPart
                                    key={part.id}
                                    part={part}
                                    isSelected={selectedPartId === part.id}
                                    onSelect={onSelectPart}
                                />
                            ))}
                        </group>
                    </Float>
                </Center>

                <ContactShadows resolution={1024} scale={1000} blur={2} opacity={0.5} far={100} color="#000000" />
                <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    minDistance={200}
                    maxDistance={1000}
                    autoRotate={!selectedPartId}
                    autoRotateSpeed={0.5}
                />
                <Environment preset="city" />
            </Canvas>

            <div className="absolute bottom-4 right-4 text-xs text-gray-500 pointer-events-none">
                Drag to rotate • Scroll to zoom
            </div>
        </div>
    );
};

export default Cow3D;
