import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Html, useProgress } from '@react-three/drei';
import type { Group } from 'three';

const MODEL_PATH = '/models/humanoid_Ai.glb';

function RobotModel() {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(MODEL_PATH);

  // Cible de rotation (mise à jour instantanément au mouvement souris)
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Position normalisée : -1 → +1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);

      // Amplitude augmentée pour un mouvement bien visible
      target.current.y = x * 0.9;    // Gauche/droite (plus marqué)
      target.current.x = y * 0.35;   // Haut/bas
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const x = (touch.clientX / window.innerWidth) * 2 - 1;
      const y = -((touch.clientY / window.innerHeight) * 2 - 1);
      target.current.y = x * 0.9;
      target.current.x = y * 0.35;
    };

    // Quand la souris quitte la fenêtre, le robot revient au centre
    const handleMouseLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // ─── Réactivité : lerp accéléré (0.15 au lieu de 0.05) ─────
    // Plus la valeur est haute, plus le robot suit vite la souris.
    const LERP = 0.15;

    groupRef.current.rotation.y +=
      (target.current.y - groupRef.current.rotation.y) * LERP;

    groupRef.current.rotation.x +=
      (target.current.x - groupRef.current.rotation.x) * LERP;

    // ─── Flottement vertical subtil (garde le robot "vivant") ──
    groupRef.current.position.y = -1 + Math.sin(t * 0.8) * 0.05;
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <primitive object={scene} scale={1.8} position={[0, 0, 0]} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-32 h-px bg-border overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[10px] uppercase tracking-[0.3em] text-secondary">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

export function RobotScene() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="w-full h-full min-h-[400px]" />;
  }

  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 40 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={<Loader />}>
          <ambientLight intensity={0.5} />

          <directionalLight
            position={[5, 5, 5]}
            intensity={1.5}
            color="#ffffff"
          />

          <directionalLight
            position={[-5, -3, -5]}
            intensity={0.8}
            color="#6666ff"
          />

          <pointLight position={[0, -5, 2]} intensity={0.3} color="#ffffff" />

          <RobotModel />
        </Suspense>
      </Canvas>
    </div>
  );
}