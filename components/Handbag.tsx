"use client";
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export function Handbag(props: any) {
  const group = useRef<any>(null);
  const { scene } = useGLTF('/Handbag.glb') as any;

  scene.traverse((node: any) => {
    if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = true;

      // Ensure standard mesh materials allow clearcoat and advanced specularity formulas
      if (node.material) {
        const prevMaterial = node.material;
        
        // Convert existing material structures to custom high-specular PBR instances
        node.material = new THREE.MeshStandardMaterial({
          name: prevMaterial.name,
          map: prevMaterial.map,
          normalMap: prevMaterial.normalMap,
          roughnessMap: prevMaterial.roughnessMap,
        });

        const nameLower = node.name.toLowerCase();
        const matNameLower = prevMaterial.name ? prevMaterial.name.toLowerCase() : '';

        if (
          nameLower.includes('gold') || 
          nameLower.includes('metal') || 
          nameLower.includes('clasp') ||
          nameLower.includes('chain') ||
          matNameLower.includes('metal') ||
          matNameLower.includes('gold')
        ) {
          // Matte Gold execution - optimized to bounce environment specular highlights
          node.material.color.set('#D4AF37');
          node.material.roughness = 0.28;
          node.material.metalness = 1.0;
          node.material.envMapIntensity = 2.0; 
        } else {
          // Premium Quilted Aged Leather Execution
          node.material.color.set('#0A0A0A'); 
          node.material.roughness = 0.4;       // Lower roughness = pronounced light reflection on seams
          node.material.metalness = 0.12;      // Micro-reflectivity values to prevent flat ink-black mapping
          
          // Inject a physical glossy protective clearcoat layer for surface finish depth
          node.material.clearcoat = 0.4;
          node.material.clearcoatRoughness = 0.3;
          node.material.envMapIntensity = 1.5;
        }
      }
    }
  });

  // Soft automatic drift configuration to continually reveal lighting variations
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.08 + state.mouse.x * 0.12;
      group.current.rotation.x = state.mouse.y * 0.06;
    }
  });

  return (
    <primitive 
      ref={group}
      object={scene} 
      {...props}
    />
  );
}

useGLTF.preload('/Handbag.glb');