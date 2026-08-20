import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const VoidSphereCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create high-density sphere geometry for organic surface deformation
    const geometry = new THREE.IcosahedronGeometry(2.1, 24);
    const originalPositions = geometry.attributes.position.clone();
    
    // Wireframe Mesh Material - Monochromatic Brutalist dark wireframe with bright vertex highlights
    const wireMaterial = new THREE.MeshStandardMaterial({
      color: 0x141414,
      wireframe: true,
      roughness: 0.8,
      metalness: 0.2,
      wireframeLinewidth: 1,
    });

    // Solid inner core material to give depth and occlusion
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.9,
      metalness: 0.1,
    });

    const mesh = new THREE.Mesh(geometry, wireMaterial);
    scene.add(mesh);

    const innerMesh = new THREE.Mesh(geometry.clone(), innerMaterial);
    innerMesh.scale.set(0.985, 0.985, 0.985);
    scene.add(innerMesh);

    // Subtle lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 2.5, 20);
    pointLight1.position.set(4, 5, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x888888, 1.5, 20);
    pointLight2.position.set(-4, -4, 2);
    scene.add(pointLight2);

    // Mouse tracking for reactive rotation
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 0.7;

      // Smooth mouse follow
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      mesh.rotation.y = time * 0.15 + mouseX * 1.5;
      mesh.rotation.x = time * 0.08 + mouseY * 1.2;
      innerMesh.rotation.copy(mesh.rotation);

      // Deform vertices organically
      const positions = geometry.attributes.position;
      const orig = originalPositions.array as Float32Array;
      const arr = positions.array as Float32Array;

      for (let i = 0; i < positions.count; i++) {
        const ox = orig[i * 3];
        const oy = orig[i * 3 + 1];
        const oz = orig[i * 3 + 2];

        // Multi-frequency harmonic wave deformation
        const freq1 = Math.sin(ox * 2.5 + time * 1.8) * Math.cos(oy * 2.2 + time * 1.4);
        const freq2 = Math.sin(oz * 3.0 + time * 1.2) * 0.5;
        const freq3 = Math.cos((ox + oy + oz) * 1.8 + time * 2.0) * 0.3;

        const displacement = 1 + (freq1 + freq2 + freq3) * 0.12;

        arr[i * 3] = ox * displacement;
        arr[i * 3 + 1] = oy * displacement;
        arr[i * 3 + 2] = oz * displacement;
      }

      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      wireMaterial.dispose();
      innerMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[440px] sm:min-h-[560px] md:min-h-[680px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
    />
  );
};
