
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../contexts/ThemeContext';

const TheConstruct: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const requestID = useRef<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const { currentTheme } = useTheme();
  
  // Refs to hold objects we need to update when theme changes
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const lightsRef = useRef<THREE.DirectionalLight[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            setIsVisible(entry.isIntersecting);
        },
        { threshold: 0 }
    );

    if (containerRef.current) {
        observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Effect to update colors when theme changes
  useEffect(() => {
      const accentColor = new THREE.Color(currentTheme.colors.accent);
      
      materialsRef.current.forEach(mat => {
          mat.color.set(accentColor);
      });
      
      lightsRef.current.forEach(light => {
          light.color.set(accentColor);
      });
  }, [currentTheme]);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.03); // Blend into background

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap DPR
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(currentTheme.colors.accent, 2);
    dirLight.position.set(10, 10, 10);
    scene.add(dirLight);
    lightsRef.current.push(dirLight);

    const blueLight = new THREE.PointLight(0x4444ff, 0.5);
    blueLight.position.set(-10, -10, 5);
    scene.add(blueLight);

    // --- Geometry: The "Debris" Field ---
    const geometryGroup = new THREE.Group();
    scene.add(geometryGroup);

    // Create a variety of geometries to look like "scrap" or "parts"
    const geometries = [
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.TetrahedronGeometry(0.4),
      new THREE.ConeGeometry(0.3, 0.8, 4),
      new THREE.IcosahedronGeometry(0.4),
    ];

    const matGold = new THREE.MeshStandardMaterial({ color: currentTheme.colors.accent, metalness: 1, roughness: 0.2 });
    materialsRef.current.push(matGold);

    const materials = [
      matGold, // Dynamic Gold/Accent
      new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.5, roughness: 0.8 }), // Dark Grey
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.1, roughness: 0.1, transparent: true, opacity: 0.8 }), // Glass-like
    ];

    const particleCount = 60;
    const particles: { mesh: THREE.Mesh, speed: number, axis: THREE.Vector3, initialPos: THREE.Vector3, randomOffset: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const geo = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geo, mat);

      // Random position in a spherical cloud
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const radius = 4 + Math.random() * 4; // Between 4 and 8

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      mesh.position.set(x, y, z);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      
      const scale = 0.5 + Math.random() * 1.5;
      mesh.scale.set(scale, scale, scale);

      geometryGroup.add(mesh);
      
      particles.push({
        mesh,
        speed: (Math.random() - 0.5) * 0.02,
        axis: new THREE.Vector3(Math.random()-0.5, Math.random()-0.5, Math.random()-0.5).normalize(),
        initialPos: new THREE.Vector3(x, y, z),
        randomOffset: Math.random() * 100
      });
    }

    // --- Mouse Interaction ---
    const mouse = new THREE.Vector2(0, 0);
    const targetRotation = new THREE.Vector2(0, 0);

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- Animation Loop ---
    const animate = () => {
      requestID.current = requestAnimationFrame(animate);
      
      // Optimization: Completely skip frame if not in view
      if (!isVisible || !rendererRef.current) return;

      const time = Date.now() * 0.001;

      // Group Rotation (Smooth look at mouse)
      targetRotation.x = mouse.y * 0.5;
      targetRotation.y = mouse.x * 0.5;

      geometryGroup.rotation.x += (targetRotation.x - geometryGroup.rotation.x) * 0.05;
      geometryGroup.rotation.y += (targetRotation.y - geometryGroup.rotation.y) * 0.05;

      // Individual Particle Animation (Breathing/Orbiting)
      particles.forEach((p) => {
        // Rotate object itself
        p.mesh.rotation.x += p.speed;
        p.mesh.rotation.y += p.speed;

        // "Breathe" effect: Move in and out from center based on time
        
        p.mesh.position.x = p.initialPos.x + Math.sin(time * 0.5 + p.randomOffset) * 0.5;
        p.mesh.position.y = p.initialPos.y + Math.cos(time * 0.3 + p.randomOffset) * 0.5;
        p.mesh.position.z = p.initialPos.z + Math.sin(time * 0.2 + p.randomOffset) * 0.5;
      });

      // Slowly rotate the whole cloud
      geometryGroup.rotation.z += 0.002;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(requestID.current);
      
      // DISPOSE GEOMETRIES & MATERIALS (Fix Memory Leak)
      geometries.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
      
      if (containerRef.current && rendererRef.current) {
        if (containerRef.current.contains(rendererRef.current.domElement)) {
            containerRef.current.removeChild(rendererRef.current.domElement);
        }
      }
      rendererRef.current?.dispose();
      rendererRef.current?.forceContextLoss();
      
      // Clear refs
      materialsRef.current = [];
      lightsRef.current = [];
    };
  }, [isVisible]); // Important: Re-run if visibility changes to ensure context is valid, though usually we rely on isVisible check in loop

  return (
    <div className="w-full h-[400px] bg-black relative overflow-hidden flex flex-col items-center justify-center border-y border-white/5">
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
         {/* Subtle grid background behind the sculpture */}
         <div className="w-full h-full bg-[linear-gradient(rgba(197,148,1,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(197,148,1,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>
      
      {/* 3D Canvas */}
      <div ref={containerRef} className="absolute inset-0 z-10" />

      {/* Overlay Text */}
      <div className="relative z-20 pointer-events-none text-center mix-blend-difference">
         <h3 className="text-accent text-xs font-mono tracking-[0.5em] uppercase mb-2">The Construct</h3>
         <p className="text-white/50 text-[10px] uppercase tracking-widest">Order from Chaos</p>
      </div>
    </div>
  );
};

export default TheConstruct;
