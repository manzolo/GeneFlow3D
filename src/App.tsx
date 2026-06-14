import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useStore } from './state/store';
import { DNAHelix } from './components/DNAHelix';
import { TranscriptionScene } from './components/TranscriptionScene';
import { TranslationScene } from './components/TranslationScene';
import { SpeciesComparisonScene, SpeciesComparisonPanel } from './components/SpeciesComparison';
import { GeneticCodeTable } from './components/GeneticCodeTable';
import { Controls } from './components/Controls';
import { InfoPanel } from './components/InfoPanel';
import { LangToggle } from './components/LangToggle';
import { Credits } from './components/Credits';

export default function App() {
  const mode = useStore((s) => s.mode);
  const coding = useStore((s) => s.coding);
  const dnaForm = useStore((s) => s.dnaForm);

  return (
    <>
      <InfoPanel />
      <Controls />

      <div className="topbar">
        <LangToggle />
        <Credits />
      </div>

      {mode === 'code' && <GeneticCodeTable />}
      {mode === 'compare' && <SpeciesComparisonPanel />}

      <Canvas camera={{ position: [2, 1, 34], fov: 50 }} dpr={[1, 2]}>
        <color attach="background" args={['#05070d']} />
        <ambientLight intensity={0.45} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4a90d9" />
        <Stars radius={120} depth={50} count={3000} factor={4} fade speed={0.5} />

        {(mode === 'explore' || mode === 'code') && (
          <DNAHelix sequence={coding} autoRotate form={dnaForm} />
        )}
        {mode === 'transcription' && <TranscriptionScene />}
        {mode === 'translation' && <TranslationScene />}
        {mode === 'compare' && <SpeciesComparisonScene />}

        <OrbitControls enableDamping dampingFactor={0.08} minDistance={6} maxDistance={70} />
      </Canvas>
    </>
  );
}
