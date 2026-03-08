
import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { useEasterEgg } from '../contexts/EasterEggContext';
import { useTheme } from '../contexts/ThemeContext';

export interface ThreeRobotHandle {
  handleRobotClick: (e: { clientX: number, clientY: number, stopPropagation?: () => void }) => void;
}

interface ThreeRobotProps {
  expression?: 'neutral' | 'happy' | 'suspicious' | 'angry' | 'surprised' | 'sad' | 'dizzy' | 'scared';
  disableInteraction?: boolean;
}

const ThreeRobot = forwardRef<ThreeRobotHandle, ThreeRobotProps>(({ expression = 'neutral', disableInteraction = false }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<THREE.Group | null>(null);
  const eyesRef = useRef<{left: THREE.Mesh, right: THREE.Mesh, mat: THREE.MeshBasicMaterial} | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const requestID = useRef<number>(0);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  
  const isVisibleRef = useRef(true);
  const expressionRef = useRef(expression);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastMoveTimeRef = useRef(Date.now());

  const { setMode, activeMode, unlockAchievement } = useEasterEgg();
  const { currentTheme } = useTheme();
  
  // Ref to hold the current theme accent color for the animation loop
  const accentRef = useRef(currentTheme.colors.accent);

  // Material Refs to update on theme change
  const materialsRef = useRef<{
      gold: THREE.MeshStandardMaterial;
      body: THREE.MeshStandardMaterial;
      glass: THREE.MeshStandardMaterial;
      eyeGlow: THREE.MeshBasicMaterial;
      fillLight: THREE.DirectionalLight;
  } | null>(null);

  useEffect(() => {
    expressionRef.current = expression;
  }, [expression]);

  // Update materials and ref when theme changes
  useEffect(() => {
      if (currentTheme.id === 'windows-os') return; // Handled by full recreation

      accentRef.current = currentTheme.colors.accent;
      
      if (materialsRef.current) {
          materialsRef.current.gold.color.set(currentTheme.colors.accent);
          materialsRef.current.eyeGlow.color.set(currentTheme.colors.accent);
          materialsRef.current.fillLight.color.set(currentTheme.colors.accent);
          
          // CRITICAL FIX: If light mode, make robot DARK GREY/BLACK so it's visible against white bg
          // If dark mode, keep it dark grey/black as well (standard look).
          // Essentially, the robot body should always be dark to contrast with lights/gold.
          const isLight = currentTheme.type === 'light';
          materialsRef.current.body.color.set(isLight ? 0x222222 : 0x151515);
      }
  }, [currentTheme]);

  const handleRobotClick = (e: { clientX: number, clientY: number, stopPropagation?: () => void }) => {
      if (disableInteraction) return; 
      
      if (!containerRef.current || !cameraRef.current || !eyesRef.current) return;
      
      if (e.stopPropagation) e.stopPropagation(); 

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(x, y), cameraRef.current);

      const intersects = raycaster.intersectObjects([eyesRef.current.left, eyesRef.current.right]);
      if (intersects.length > 0) {
          setMode(activeMode === 'night-vision' ? 'default' : 'night-vision');
          unlockAchievement('Night Owl');
      }
  };

  useImperativeHandle(ref, () => ({
    handleRobotClick
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    if (rendererRef.current) {
        cancelAnimationFrame(requestID.current);
        if (containerRef.current.contains(rendererRef.current.domElement)) {
            containerRef.current.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
    }

    const width = containerRef.current.clientWidth || 280; 
    const height = containerRef.current.clientHeight || 280;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 16); 
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); 
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0x404040, 1.0); 
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 5.0);
    mainLight.position.set(-50, 50, 50); 
    mainLight.castShadow = true;
    scene.add(mainLight);

    // Dynamic accent light - initial value
    const fillLight = new THREE.DirectionalLight(accentRef.current, 1.0);
    fillLight.position.set(50, 0, 20);
    scene.add(fillLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 2.0);
    topLight.position.set(0, 20, -10);
    scene.add(topLight);

    const generateTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256; 
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 5000; i++) {
           const x = Math.random() * 256;
           const y = Math.random() * 256;
           const opacity = Math.random() * 0.05;
           ctx.fillStyle = `rgba(0,0,0,${opacity})`;
           ctx.fillRect(x, y, 2, 2);
           ctx.fillStyle = `rgba(255,255,255,${opacity})`;
           ctx.fillRect(x, y, 2, 2);
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      return texture;
    };

    const generatePixelTexture = (color: string, isEye: boolean = false) => {
      const canvas = document.createElement('canvas');
      canvas.width = 16; 
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 16, 16);
        if (!isEye) {
            for (let i = 0; i < 100; i++) {
               const x = Math.floor(Math.random() * 16);
               const y = Math.floor(Math.random() * 16);
               ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
               ctx.fillRect(x, y, 1, 1);
            }
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.NearestFilter;
      return texture;
    };

    const grungeTexture = generateTexture();
    const isWindows = currentTheme.id === 'windows-os';
    const pixelBodyTex = generatePixelTexture('#c0c0c0');
    const pixelGoldTex = generatePixelTexture('#0000FF'); // Bright blue instead of navy
    const pixelEyeTex = generatePixelTexture('#0000FF', true); // Use bright blue for eyes too to match

    // Materials using Initial Theme Colors
    const isLight = currentTheme.type === 'light';
    const matBody = isWindows ? new THREE.MeshStandardMaterial({ 
      map: pixelBodyTex,
      roughness: 1.0,
      metalness: 0.0,
    }) : new THREE.MeshStandardMaterial({
      color: isLight ? 0x222222 : 0x151515, // Always dark body for contrast
      roughness: 0.6,
      metalness: 0.7,
      bumpMap: grungeTexture,
      bumpScale: 0.02,
      roughnessMap: grungeTexture,
    });

    const matGold = isWindows ? new THREE.MeshStandardMaterial({ 
      map: pixelGoldTex,
      roughness: 1.0,
      metalness: 0.0,
    }) : new THREE.MeshStandardMaterial({
      color: accentRef.current,
      roughness: 0.35, 
      metalness: 1.0,
      bumpMap: grungeTexture,
      bumpScale: 0.015,
      roughnessMap: grungeTexture,
    });

    const matGlass = isWindows ? new THREE.MeshBasicMaterial({ color: 0x000000 }) : new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.1,
      metalness: 0.9,
    });

    const matEyeGlow = isWindows ? new THREE.MeshBasicMaterial({ map: pixelEyeTex }) : new THREE.MeshBasicMaterial({ color: accentRef.current });

    // Store refs for dynamic updating
    materialsRef.current = {
        gold: matGold as any,
        body: matBody as any,
        glass: matGlass as any,
        eyeGlow: matEyeGlow,
        fillLight: fillLight
    };

    const robotGroup = new THREE.Group();
    scene.add(robotGroup);
    robotRef.current = robotGroup;

    const Y_OFFSET = 1.2;

    const headGeo = isWindows ? new THREE.BoxGeometry(2.5, 2.2, 2.2) : new RoundedBoxGeometry(2.5, 2.2, 2.2, 4, 0.2);
    const head = new THREE.Mesh(headGeo, matBody);
    head.position.y = Y_OFFSET;
    head.castShadow = true;
    head.receiveShadow = true;
    robotGroup.add(head);

    const faceGeo = isWindows ? new THREE.BoxGeometry(2.1, 1.3, 0.2) : new RoundedBoxGeometry(2.1, 1.3, 0.2, 4, 0.05);
    const faceplate = new THREE.Mesh(faceGeo, matGlass);
    faceplate.position.set(0, 0.1 + Y_OFFSET, 1.15); 
    faceplate.castShadow = true;
    faceplate.receiveShadow = true;
    robotGroup.add(faceplate);

    const eyeGeo = isWindows ? new THREE.BoxGeometry(0.6, 0.28, 0.05) : new RoundedBoxGeometry(0.6, 0.28, 0.05, 4, 0.05);
    const leftEye = new THREE.Mesh(eyeGeo, matEyeGlow);
    leftEye.position.set(-0.6, 0.1 + Y_OFFSET, 1.28); 
    robotGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, matEyeGlow);
    rightEye.position.set(0.6, 0.1 + Y_OFFSET, 1.28);
    robotGroup.add(rightEye);
    
    eyesRef.current = { left: leftEye, right: rightEye, mat: matEyeGlow };

    const jawGeo = isWindows ? new THREE.BoxGeometry(1.8, 0.6, 1.0) : new RoundedBoxGeometry(1.8, 0.6, 1.0, 4, 0.1);
    const jaw = new THREE.Mesh(jawGeo, matGold);
    jaw.position.set(0, -1.3 + Y_OFFSET, 0);
    jaw.castShadow = true;
    jaw.receiveShadow = true;
    robotGroup.add(jaw);

    const earGroup = new THREE.Group();
    robotGroup.add(earGroup);

    const earGeo = isWindows ? new THREE.BoxGeometry(0.8, 0.8, 0.4) : new THREE.CylinderGeometry(0.7, 0.7, 0.4, 32);
    if (!isWindows) earGeo.rotateZ(Math.PI / 2);
    const earInnerGeo = isWindows ? new THREE.BoxGeometry(0.6, 0.6, 0.42) : new THREE.CylinderGeometry(0.5, 0.5, 0.42, 32); 
    if (!isWindows) earInnerGeo.rotateZ(Math.PI / 2);

    const leOuter = new THREE.Mesh(earGeo, matGold);
    leOuter.position.set(-1.45, Y_OFFSET, 0); 
    leOuter.castShadow = true;
    earGroup.add(leOuter);
    
    const leInner = new THREE.Mesh(earInnerGeo, matBody);
    leInner.position.set(-1.45, Y_OFFSET, 0);
    earGroup.add(leInner);

    const reOuter = new THREE.Mesh(earGeo, matGold);
    reOuter.position.set(1.45, Y_OFFSET, 0);
    reOuter.castShadow = true;
    earGroup.add(reOuter);

    const reInner = new THREE.Mesh(earInnerGeo, matBody);
    reInner.position.set(1.45, Y_OFFSET, 0);
    earGroup.add(reInner);

    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0.8, 1.1 + Y_OFFSET, 0);
    robotGroup.add(antennaGroup);

    const stemGeo = isWindows ? new THREE.BoxGeometry(0.1, 0.8, 0.1) : new THREE.CylinderGeometry(0.05, 0.05, 0.8);
    const stem = new THREE.Mesh(stemGeo, matBody);
    stem.position.set(0, 0.4, 0);
    antennaGroup.add(stem);

    const bulbGeo = isWindows ? new THREE.BoxGeometry(0.3, 0.3, 0.3) : new THREE.SphereGeometry(0.15);
    const bulb = new THREE.Mesh(bulbGeo, matGold);
    bulb.position.set(0, 0.8, 0);
    antennaGroup.add(bulb);

    const clock = new THREE.Clock();
    let blinkNextTime = 2;
    let happyAnimStart = 0;
    let prevExpression = 'neutral';

    const onMouseMove = (event: MouseEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
      lastMoveTimeRef.current = Date.now();
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestID.current = requestAnimationFrame(animate);
      
      if (!isVisibleRef.current || !rendererRef.current) return;

      const time = clock.getElapsedTime();
      const currentExpression = expressionRef.current;
      const now = Date.now();
      
      if (currentExpression === 'happy' && prevExpression !== 'happy') {
        happyAnimStart = time;
      }
      prevExpression = currentExpression;

      let targetRotX = 0;
      let targetRotY = 0;
      let targetRotZ = 0;

      const isIdle = (now - lastMoveTimeRef.current) > 1500;

      if (!isIdle && containerRef.current && currentExpression !== 'dizzy') {
          const rect = containerRef.current.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          
          const deltaX = mouseRef.current.x - centerX;
          const deltaY = mouseRef.current.y - centerY;
          
          targetRotY = (deltaX / 400); 
          targetRotX = (deltaY / 400); 

          targetRotY = Math.max(-1.0, Math.min(1.0, targetRotY));
          targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX));
      } else if (currentExpression === 'sad') {
          targetRotX = 0.5;
          targetRotY = 0;
      }

      const lookSpeed = 0.15;

      // Ensure color is correct using the live ref (handles theme changes)
      let eyeColor = new THREE.Color(accentRef.current); 

      if (currentExpression === 'happy') {
        const animTime = time - happyAnimStart;
        if (animTime < 2.0) {
           targetRotX += Math.sin(animTime * 12) * 0.15;
        } 
      } else if (currentExpression === 'suspicious') {
        targetRotZ = 0.1; 
      } else if (currentExpression === 'angry') {
        targetRotX = 0.2; 
        eyeColor = new THREE.Color(0xff0000); 
        targetRotY += Math.sin(time * 30) * 0.1;
      } else if (currentExpression === 'surprised') {
        targetRotX = -0.3; 
        targetRotX += Math.sin(time * 50) * 0.05;
      } else if (currentExpression === 'dizzy') {
        targetRotZ = Math.sin(time * 5) * 0.5;
        targetRotY = (time * 5) % (Math.PI * 2);
        eyeColor = new THREE.Color(0x00ff00); 
      } else if (currentExpression === 'sad') {
        eyeColor = new THREE.Color(0x0000ff); 
      } else if (currentExpression === 'scared') {
        eyeColor = new THREE.Color(0xffffff); 
        targetRotX += Math.sin(time * 60) * 0.02; 
      }

      if (eyesRef.current) {
          eyesRef.current.mat.color.copy(eyeColor);
      }

      if (robotGroup) {
        robotGroup.rotation.x += (targetRotX - robotGroup.rotation.x) * lookSpeed;
        if (currentExpression !== 'dizzy') {
            robotGroup.rotation.y += (targetRotY - robotGroup.rotation.y) * lookSpeed;
        } else {
            robotGroup.rotation.y = targetRotY; 
        }
        robotGroup.rotation.z += (targetRotZ - robotGroup.rotation.z) * lookSpeed;
        robotGroup.position.y = (Math.sin(time * 2) * 0.1) - 0.5; 
        antennaGroup.rotation.z = Math.sin(time * 5) * 0.1 + (Math.sin(time * 20) * 0.02) - (targetRotY * 0.2);
      }

      let targetLeftEyeScale = 1;
      let targetRightEyeScale = 1;

      if (currentExpression === 'happy') {
         targetLeftEyeScale = 0.6;
         targetRightEyeScale = 0.6;
      } else if (currentExpression === 'suspicious') {
         targetLeftEyeScale = 0.3;
         targetRightEyeScale = 0.3;
      } else if (currentExpression === 'angry') {
         targetLeftEyeScale = 0.2; 
         targetRightEyeScale = 0.2;
      } else if (currentExpression === 'surprised') {
         targetLeftEyeScale = 1.5; 
         targetRightEyeScale = 1.5;
      } else if (currentExpression === 'scared') {
         targetLeftEyeScale = 0.3; 
         targetRightEyeScale = 0.3;
      } else if (currentExpression === 'dizzy') {
         targetLeftEyeScale = 0.5 + Math.sin(time * 10) * 0.4;
         targetRightEyeScale = 0.5 + Math.cos(time * 10) * 0.4;
      }

      let isBlinking = false;
      if (time > blinkNextTime) {
        if (time < blinkNextTime + 0.15) {
          isBlinking = true;
        } else {
          blinkNextTime = time + Math.random() * 3 + 1;
        }
      }

      if (['angry', 'surprised', 'dizzy'].includes(currentExpression)) isBlinking = false;

      if (eyesRef.current) {
        if (isBlinking) {
           eyesRef.current.left.scale.y = 0.1;
           eyesRef.current.right.scale.y = 0.1;
        } else {
           eyesRef.current.left.scale.y += (targetLeftEyeScale - eyesRef.current.left.scale.y) * 0.2;
           eyesRef.current.right.scale.y += (targetRightEyeScale - eyesRef.current.right.scale.y) * 0.2;
           eyesRef.current.left.scale.x = 1;
           eyesRef.current.right.scale.x = 1;
        }
      }

      rendererRef.current.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      
      const isMobileResize = w < 768;
      camera.position.z = isMobileResize ? 16 : 16;

      rendererRef.current.setSize(w, h);
    };
    
    const resizeObserver = new ResizeObserver(() => {
        handleResize();
    });
    resizeObserver.observe(containerRef.current);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      cancelAnimationFrame(requestID.current);
      
      if (scene) {
          scene.traverse((object) => {
              if (object instanceof THREE.Mesh) {
                  if (object.geometry) object.geometry.dispose();
                  if (object.material) {
                      if (Array.isArray(object.material)) {
                          object.material.forEach(m => m.dispose());
                      } else {
                          object.material.dispose();
                      }
                  }
              }
          });
      }
      
      if (rendererRef.current) {
        if (containerRef.current && containerRef.current.contains(rendererRef.current.domElement)) {
            containerRef.current.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
        rendererRef.current.forceContextLoss();
      }
    };
  }, [currentTheme.id]); 

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full touch-none"
      aria-label="3D Interactive Robot Avatar"
    />
  );
});

export default ThreeRobot;
