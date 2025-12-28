
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(5, 5, 10);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Fix: Using THREE.DirectionalLight class instead of the variable name 'directionalLight' to avoid temporal dead zone error
    const directionalLight = new THREE.DirectionalLight(0x6366f1, 1); // Indigo color
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Stylized Road
    const roadGeometry = new THREE.PlaneGeometry(20, 100);
    const roadMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x1e293b, 
      side: THREE.DoubleSide 
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = -0.5;
    scene.add(road);

    // Road lines
    const lineGroup = new THREE.Group();
    for (let i = 0; i < 20; i++) {
      const lineGeom = new THREE.BoxGeometry(0.2, 0.01, 2);
      const lineMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
      const line = new THREE.Mesh(lineGeom, lineMat);
      line.position.set(0, -0.48, i * 6 - 50);
      lineGroup.add(line);
    }
    scene.add(lineGroup);

    // Stylized Bus (Box)
    const busGroup = new THREE.Group();
    const bodyGeom = new THREE.BoxGeometry(2, 1.2, 4);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x6366f1 }); // Indigo
    const body = new THREE.Mesh(bodyGeom, bodyMat);
    busGroup.add(body);

    const windowGeom = new THREE.BoxGeometry(2.1, 0.5, 3.5);
    const windowMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const windows = new THREE.Mesh(windowGeom, windowMat);
    windows.position.y = 0.2;
    busGroup.add(windows);

    busGroup.position.set(0, 0.2, 0);
    scene.add(busGroup);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Animate road lines for motion effect
      lineGroup.children.forEach((line) => {
        line.position.z += 0.2;
        if (line.position.z > 20) {
          line.position.z = -80;
        }
      });

      // Subtle bus movement
      busGroup.rotation.y = Math.sin(Date.now() * 0.001) * 0.05;
      busGroup.position.y = 0.2 + Math.sin(Date.now() * 0.005) * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default ThreeHero;
