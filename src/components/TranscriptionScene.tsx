import { useFrame } from '@react-three/fiber';
import { useStore } from '../state/store';
import { DNAHelix } from './DNAHelix';
import { RNAPolymerase } from './RNAPolymerase';
import { MessengerRNA } from './MessengerRNA';

/** Avanza la trascrizione a ogni frame leggendo lo stato dallo store. */
function Ticker() {
  useFrame((_, dt) => useStore.getState().tick(dt));
  return null;
}

export function TranscriptionScene() {
  const coding = useStore((s) => s.coding);
  // La bolla si muove per "scatti" di una base: evita di ricostruire la
  // geometria a ogni frame (polimerasi e mRNA restano comunque fluidi).
  const bubbleIndex = useStore((s) => Math.floor(s.progress));

  return (
    <>
      <Ticker />
      <DNAHelix sequence={coding} bubbleAt={bubbleIndex} bubbleWidth={5} />
      <RNAPolymerase />
      <MessengerRNA />
    </>
  );
}
