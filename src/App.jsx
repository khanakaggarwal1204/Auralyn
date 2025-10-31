// App.jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Stars, Html } from "@react-three/drei";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black">
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
  <ambientLight intensity={0.7} />
  <directionalLight position={[2, 8, 5]} intensity={1.6} color="#a259f7" />
  <Stars radius={50} depth={40} count={2000} factor={4} fade />
  <Float speed={2.5} rotationIntensity={2.2} floatIntensity={2.5}>
    <mesh>
      <sphereGeometry args={[1.7, 64, 64]} />
      <meshStandardMaterial
        color="#a259f7"
        emissive="#7c3aed"
        emissiveIntensity={1.75}
        metalness={0.9}
        roughness={0.22}
        transparent
        opacity={0.95}
      />
    </mesh>
  </Float>
  <OrbitControls enableZoom={false} />
</Canvas>

<motion.h1 className="text-5xl font-extrabold text-white drop-shadow-md mb-4">
  Aurlyn Music App
</motion.h1>
<motion.p className="text-lg text-purple-100 mb-2">
  Coming soon — mood-based music recommendations.
</motion.p>
<motion.button
  whileHover={{ scale: 1.1, backgroundColor: "#a259f7", color: "#fff" }}
  className="px-8 py-3 mt-4 rounded-xl bg-white/10 backdrop-blur-xl shadow-lg border border-white/20 text-purple-100 font-semibold transition-all"
>
  Experience Aurlyn
</motion.button>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg text-purple-200 mt-4 mb-8"
      >
        Coming soon — mood-based music recommendations.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.1, backgroundColor: "#9F7AEA" }}
        className="px-6 py-2 rounded-lg backdrop-blur-lg bg-white/20 text-purple-300 shadow-md transition-all"
      >
        Experience Aurlyn
      </motion.button>
      <footer className="mt-16 text-purple-100 opacity-70">
        AI-driven music syncs with your mood, motion, and surroundings — redefining how you feel every beat.
      </footer>
    </div>
  );
}
