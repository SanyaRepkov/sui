import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useRef } from 'react';
import { ShaderMaterial } from 'three';

// Простая сфера для Земли
const Earth = () => {
  const earthRef = useRef();

  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
};

// Постобработка для дезеринга
const DitherEffect = () => {
  const shaderCode = `
    uniform float time;
    varying vec2 vUv;
    void main() {
      float noise = fract(sin(dot(vUv.xy, vec2(12.9898, 78.233))) * 43758.5453);
      vec3 color = vec3(noise);
      gl_FragColor = vec4(color, 1.0);
    }
  `;
  const material = new ShaderMaterial({
    fragmentShader: shaderCode,
    uniforms: { time: { value: 0 } },
  });

  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} />
    </mesh>
  );
};

// Основной компонент
function App() {
  return (
    <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
      <Suspense fallback={null}>
        {/* Сфера Земли */}
        <Earth />
        {/* Контролы для перемещения камеры */}
        <OrbitControls />
        {/* Эффекты постобработки */}
        <EffectComposer>
          <Bloom intensity={0.1} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
          <Noise opacity={0.1} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}

export default App;
