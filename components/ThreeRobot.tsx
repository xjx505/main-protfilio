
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
  
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);
  const spinVelocityRef = useRef(0);
  const lastMouseXRef = useRef(0);
  const internalExpressionRef = useRef<'neutral' | 'angry' | 'dizzy' | null>(null);
  const expressionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

      // Easter egg: Angry on multiple clicks
      clickCountRef.current += 1;
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
      clickTimerRef.current = setTimeout(() => {
          clickCountRef.current = 0;
      }, 2000);

      if (clickCountRef.current >= 5) {
          internalExpressionRef.current = 'angry';
          if (expressionTimeoutRef.current) clearTimeout(expressionTimeoutRef.current);
          expressionTimeoutRef.current = setTimeout(() => {
              internalExpressionRef.current = null;
              clickCountRef.current = 0;
          }, 3000);
      }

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

    const generatePixelTexture = (color1: string, color2: string, size: number = 4) => {
      const canvas = document.createElement('canvas');
      canvas.width = size; 
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = color1;
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = color2;
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                if ((x + y) % 2 === 0) {
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.NearestFilter;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(8, 8);
      return texture;
    };

    const grungeTexture = generateTexture();
    const isWindows = currentTheme.id === 'windows-os';
    const pixelBodyTex = generatePixelTexture('#c0c0c0', '#a0a0a0', 4);
    const pixelGoldTex = generatePixelTexture(accentRef.current, '#0000ff', 4);
    const pixelEyeTex = generatePixelTexture('#00FFFF', '#ffffff', 2);
    const pixelGlassTex = generatePixelTexture('#000000', '#004040', 4);

    // Materials using Initial Theme Colors
    const isLight = currentTheme.type === 'light';
    
    // Windows 95 3D style: Basic material with pixel texture for that retro software rendering look
    const matBody = isWindows ? new THREE.MeshBasicMaterial({ 
      map: pixelBodyTex,
    }) : new THREE.MeshStandardMaterial({
      color: isLight ? 0x222222 : 0x151515, // Always dark body for contrast
      roughness: 0.6,
      metalness: 0.7,
      bumpMap: grungeTexture,
      bumpScale: 0.02,
      roughnessMap: grungeTexture,
    });

    const matGold = isWindows ? new THREE.MeshBasicMaterial({ 
      map: pixelGoldTex,
    }) : new THREE.MeshStandardMaterial({
      color: accentRef.current,
      roughness: 0.35, 
      metalness: 1.0,
      bumpMap: grungeTexture,
      bumpScale: 0.015,
      roughnessMap: grungeTexture,
    });

    const matGlass = isWindows ? new THREE.MeshBasicMaterial({ 
      map: pixelGlassTex,
    }) : new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.1,
      metalness: 0.9,
    });

    // Neon blue eyes for Windows OS for high visibility against black faceplate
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

    const addWireframe = (mesh: THREE.Mesh, geo: THREE.BufferGeometry) => {
        if (isWindows) {
            const edges = new THREE.EdgesGeometry(geo);
            const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 1 }));
            mesh.add(line);
        }
    };

    const headGeo = isWindows ? new THREE.BoxGeometry(2.5, 2.2, 2.2) : new RoundedBoxGeometry(2.5, 2.2, 2.2, 4, 0.2);
    const head = new THREE.Mesh(headGeo, matBody);
    head.position.y = Y_OFFSET;
    head.castShadow = true;
    head.receiveShadow = true;
    addWireframe(head, headGeo);
    robotGroup.add(head);

    const faceGeo = isWindows ? new THREE.BoxGeometry(2.1, 1.3, 0.2) : new RoundedBoxGeometry(2.1, 1.3, 0.2, 4, 0.05);
    const faceplate = new THREE.Mesh(faceGeo, matGlass);
    faceplate.position.set(0, 0.1 + Y_OFFSET, 1.15); 
    faceplate.castShadow = true;
    faceplate.receiveShadow = true;
    addWireframe(faceplate, faceGeo);
    robotGroup.add(faceplate);

    if (isWindows) {
        const btnGeo = new THREE.BoxGeometry(0.15, 0.15, 0.05);
        const btnMat = new THREE.MeshBasicMaterial({ color: 0xc0c0c0 });
        
        const closeBtn = new THREE.Mesh(btnGeo, btnMat);
        closeBtn.position.set(0.95, 0.55, 0.1);
        addWireframe(closeBtn, btnGeo);
        faceplate.add(closeBtn);

        const xGeo = new THREE.BoxGeometry(0.08, 0.02, 0.06);
        const xMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const x1 = new THREE.Mesh(xGeo, xMat);
        x1.rotation.z = Math.PI / 4;
        closeBtn.add(x1);
        const x2 = new THREE.Mesh(xGeo, xMat);
        x2.rotation.z = -Math.PI / 4;
        closeBtn.add(x2);

        const minBtn = new THREE.Mesh(btnGeo, btnMat);
        minBtn.position.set(0.75, 0.55, 0.1);
        addWireframe(minBtn, btnGeo);
        faceplate.add(minBtn);

        const minLineGeo = new THREE.BoxGeometry(0.08, 0.02, 0.06);
        const minLine = new THREE.Mesh(minLineGeo, xMat);
        minLine.position.set(0, -0.04, 0);
        minBtn.add(minLine);
    }

    const eyeGeo = isWindows ? new THREE.BoxGeometry(0.6, 0.28, 0.05) : new RoundedBoxGeometry(0.6, 0.28, 0.05, 4, 0.05);
    const leftEye = new THREE.Mesh(eyeGeo, matEyeGlow);
    leftEye.position.set(-0.6, 0.1 + Y_OFFSET, 1.28); 
    addWireframe(leftEye, eyeGeo);
    robotGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, matEyeGlow);
    rightEye.position.set(0.6, 0.1 + Y_OFFSET, 1.28);
    addWireframe(rightEye, eyeGeo);
    robotGroup.add(rightEye);
    
    eyesRef.current = { left: leftEye, right: rightEye, mat: matEyeGlow };

    const jawGeo = isWindows ? new THREE.BoxGeometry(1.8, 0.6, 1.0) : new RoundedBoxGeometry(1.8, 0.6, 1.0, 4, 0.1);
    const jaw = new THREE.Mesh(jawGeo, matGold);
    jaw.position.set(0, -1.3 + Y_OFFSET, 0);
    jaw.castShadow = true;
    jaw.receiveShadow = true;
    addWireframe(jaw, jawGeo);
    robotGroup.add(jaw);

    if (isWindows) {
        // CD-ROM drive
        const cdGeo = new THREE.BoxGeometry(1.4, 0.15, 0.1);
        const cdMat = new THREE.MeshBasicMaterial({ color: 0xc0c0c0 });
        const cdDrive = new THREE.Mesh(cdGeo, cdMat);
        cdDrive.position.set(0, 0.15, 0.51);
        addWireframe(cdDrive, cdGeo);
        jaw.add(cdDrive);

        const trayGeo = new THREE.BoxGeometry(1.2, 0.02, 0.11);
        const trayMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const tray = new THREE.Mesh(trayGeo, trayMat);
        tray.position.set(0, 0.02, 0);
        cdDrive.add(tray);

        const cdBtnGeo = new THREE.BoxGeometry(0.1, 0.04, 0.11);
        const cdBtn = new THREE.Mesh(cdBtnGeo, trayMat);
        cdBtn.position.set(0.5, -0.04, 0);
        cdDrive.add(cdBtn);

        // Floppy drive slot
        const slotGeo = new THREE.BoxGeometry(0.8, 0.05, 0.1);
        const slotMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const slot = new THREE.Mesh(slotGeo, slotMat);
        slot.position.set(0.2, -0.15, 0.51);
        jaw.add(slot);

        // Floppy drive eject button
        const ejectGeo = new THREE.BoxGeometry(0.1, 0.03, 0.05);
        const ejectMat = new THREE.MeshBasicMaterial({ color: 0x808080 });
        const eject = new THREE.Mesh(ejectGeo, ejectMat);
        eject.position.set(0.5, -0.22, 0.51);
        jaw.add(eject);

        // Floppy drive LED
        const ledGeo = new THREE.BoxGeometry(0.04, 0.04, 0.05);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(0.35, -0.22, 0.51);
        jaw.add(led);

        // Turbo Button
        const turboBtnGeo = new THREE.BoxGeometry(0.15, 0.1, 0.1);
        const turboBtnMat = new THREE.MeshBasicMaterial({ color: 0x808080 });
        const turboBtn = new THREE.Mesh(turboBtnGeo, turboBtnMat);
        turboBtn.position.set(-0.6, -0.15, 0.51);
        addWireframe(turboBtn, turboBtnGeo);
        jaw.add(turboBtn);

        // Turbo LED (Digital display "66")
        const displayGeo = new THREE.BoxGeometry(0.2, 0.1, 0.1);
        const displayMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const display = new THREE.Mesh(displayGeo, displayMat);
        display.position.set(-0.35, -0.15, 0.51);
        jaw.add(display);

        const textGeo = new THREE.BoxGeometry(0.12, 0.06, 0.11);
        const textMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const text = new THREE.Mesh(textGeo, textMat);
        display.add(text);
    }

    const earGroup = new THREE.Group();
    robotGroup.add(earGroup);

    const earGeo = isWindows ? new THREE.BoxGeometry(0.8, 0.8, 0.4) : new THREE.CylinderGeometry(0.7, 0.7, 0.4, 32);
    if (!isWindows) earGeo.rotateZ(Math.PI / 2);
    const earInnerGeo = isWindows ? new THREE.BoxGeometry(0.6, 0.6, 0.42) : new THREE.CylinderGeometry(0.5, 0.5, 0.42, 32); 
    if (!isWindows) earInnerGeo.rotateZ(Math.PI / 2);

    const leOuter = new THREE.Mesh(earGeo, matGold);
    leOuter.position.set(-1.45, Y_OFFSET, 0); 
    leOuter.castShadow = true;
    addWireframe(leOuter, earGeo);
    earGroup.add(leOuter);
    
    const leInner = new THREE.Mesh(earInnerGeo, matBody);
    leInner.position.set(-1.45, Y_OFFSET, 0);
    addWireframe(leInner, earInnerGeo);
    earGroup.add(leInner);

    const reOuter = new THREE.Mesh(earGeo, matGold);
    reOuter.position.set(1.45, Y_OFFSET, 0);
    reOuter.castShadow = true;
    addWireframe(reOuter, earGeo);
    earGroup.add(reOuter);

    const reInner = new THREE.Mesh(earInnerGeo, matBody);
    reInner.position.set(1.45, Y_OFFSET, 0);
    addWireframe(reInner, earInnerGeo);
    earGroup.add(reInner);

    if (isWindows) {
        const logoGroup = new THREE.Group();
        const sqGeo = new THREE.BoxGeometry(0.2, 0.2, 0.05);
        const redMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const greenMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const blueMat = new THREE.MeshBasicMaterial({ color: 0x0000ff });
        const yellowMat = new THREE.MeshBasicMaterial({ color: 0xffff00 });

        const rSq = new THREE.Mesh(sqGeo, redMat); rSq.position.set(-0.12, 0.12, 0.03); logoGroup.add(rSq);
        const gSq = new THREE.Mesh(sqGeo, greenMat); gSq.position.set(0.12, 0.12, 0.03); logoGroup.add(gSq);
        const bSq = new THREE.Mesh(sqGeo, blueMat); bSq.position.set(-0.12, -0.12, 0.03); logoGroup.add(bSq);
        const ySq = new THREE.Mesh(sqGeo, yellowMat); ySq.position.set(0.12, -0.12, 0.03); logoGroup.add(ySq);

        const leftLogo = logoGroup.clone();
        leftLogo.position.set(-1.86, Y_OFFSET, 0);
        leftLogo.rotation.y = -Math.PI / 2;
        earGroup.add(leftLogo);

        const rightLogo = logoGroup.clone();
        rightLogo.position.set(1.86, Y_OFFSET, 0);
        rightLogo.rotation.y = Math.PI / 2;
        earGroup.add(rightLogo);

        // Vents on the side of the head
        const ventGroup = new THREE.Group();
        const ventGeo = new THREE.BoxGeometry(0.6, 0.05, 0.05);
        const ventMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        
        for (let i = 0; i < 5; i++) {
            const vent = new THREE.Mesh(ventGeo, ventMat);
            vent.position.set(0, i * 0.15 - 0.3, 0);
            ventGroup.add(vent);
        }

        const leftVents = ventGroup.clone();
        leftVents.position.set(-1.26, Y_OFFSET, -0.5);
        leftVents.rotation.y = -Math.PI / 2;
        robotGroup.add(leftVents);

        const rightVents = ventGroup.clone();
        rightVents.position.set(1.26, Y_OFFSET, -0.5);
        rightVents.rotation.y = Math.PI / 2;
        robotGroup.add(rightVents);
    }

    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0.8, 1.1 + Y_OFFSET, 0);
    robotGroup.add(antennaGroup);

    const stemGeo = isWindows ? new THREE.BoxGeometry(0.1, 0.8, 0.1) : new THREE.CylinderGeometry(0.05, 0.05, 0.8);
    const stem = new THREE.Mesh(stemGeo, matBody);
    stem.position.set(0, 0.4, 0);
    addWireframe(stem, stemGeo);
    antennaGroup.add(stem);

    let bulb;
    if (isWindows) {
        bulb = new THREE.Group();
        const coneGeo = new THREE.CylinderGeometry(0.01, 0.15, 0.2, 4);
        const hgMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const topCone = new THREE.Mesh(coneGeo, hgMat);
        topCone.position.y = 0.1;
        const bottomCone = new THREE.Mesh(coneGeo, hgMat);
        bottomCone.rotation.x = Math.PI;
        bottomCone.position.y = -0.1;
        addWireframe(topCone, coneGeo);
        addWireframe(bottomCone, coneGeo);
        bulb.add(topCone);
        bulb.add(bottomCone);
    } else {
        const bulbGeo = new THREE.SphereGeometry(0.15);
        bulb = new THREE.Mesh(bulbGeo, matGold);
    }
    bulb.position.set(0, 0.8, 0);
    antennaGroup.add(bulb);

    const clock = new THREE.Clock();
    let blinkNextTime = 2;
    let happyAnimStart = 0;
    let prevExpression = 'neutral';

    const onMouseMove = (event: MouseEvent) => {
      const deltaX = event.clientX - lastMouseXRef.current;
      if (Math.abs(deltaX) > 50) {
          spinVelocityRef.current += Math.abs(deltaX);
      } else {
          spinVelocityRef.current *= 0.9; // decay
      }
      lastMouseXRef.current = event.clientX;

      if (spinVelocityRef.current > 3000) {
          internalExpressionRef.current = 'dizzy';
          spinVelocityRef.current = 0;
          if (expressionTimeoutRef.current) clearTimeout(expressionTimeoutRef.current);
          expressionTimeoutRef.current = setTimeout(() => {
              internalExpressionRef.current = null;
          }, 4000);
      }

      mouseRef.current = { x: event.clientX, y: event.clientY };
      lastMoveTimeRef.current = Date.now();
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestID.current = requestAnimationFrame(animate);
      
      if (!isVisibleRef.current || !rendererRef.current) return;

      const time = clock.getElapsedTime();
      const currentExpression = internalExpressionRef.current || expressionRef.current;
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
      if (currentTheme.id === 'windows-os') {
        eyeColor = new THREE.Color(0x00FFFF); // Force neon blue for Windows OS
      }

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
        if (isWindows) {
            // Retro blocky blink
            eyesRef.current.left.visible = !isBlinking;
            eyesRef.current.right.visible = !isBlinking;
            eyesRef.current.left.scale.set(1, 1, 1);
            eyesRef.current.right.scale.set(1, 1, 1);
        } else {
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
      role="img"
      aria-label="3D Interactive Robot Avatar"
      onClick={handleRobotClick as any}
    />
  );
});

export default ThreeRobot;
