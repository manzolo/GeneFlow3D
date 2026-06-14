import { create } from 'zustand';
import {
  DEMO_GENE,
  complement,
  transcribe,
  translate,
  type DNABase,
} from '../biology/genetics';

export type Mode = 'explore' | 'transcription' | 'translation';

/** Numero di "passi" totali dell'animazione nella modalità data. */
function totalUnits(mode: Mode, coding: DNABase[]): number {
  if (mode === 'translation') {
    return translate(transcribe(complement(coding))).length; // n. di codoni/residui
  }
  return coding.length; // n. di nucleotidi
}

type State = {
  mode: Mode;
  playing: boolean;
  speed: number; // basi al secondo
  /** Avanzamento in "basi" (float). 0 = inizio, length = mRNA completo. */
  progress: number;

  // Sequenza corrente.
  coding: DNABase[]; // filamento codificante (sense)
  template: DNABase[]; // filamento stampo (letto dalla polimerasi)

  setMode: (m: Mode) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
  step: (delta?: number) => void;
  setSpeed: (s: number) => void;
  /** Avanza la trascrizione di `dt` secondi (chiamato dal loop di render). */
  tick: (dt: number) => void;
  setSequence: (coding: DNABase[]) => void;
};

export const useStore = create<State>((set, get) => ({
  mode: 'explore',
  playing: false,
  speed: 2,
  progress: 0,
  coding: DEMO_GENE.coding,
  template: complement(DEMO_GENE.coding),

  setMode: (mode) => set({ mode, playing: false, progress: 0 }),
  play: () => set({ playing: true }),
  pause: () => set({ playing: false }),
  toggle: () => set((s) => ({ playing: !s.playing })),
  reset: () => set({ progress: 0, playing: false }),

  step: (delta = 1) =>
    set((s) => ({
      playing: false,
      progress: Math.max(
        0,
        Math.min(totalUnits(s.mode, s.coding), Math.round(s.progress) + delta),
      ),
    })),

  setSpeed: (speed) => set({ speed }),

  tick: (dt) => {
    const { playing, progress, speed, mode, coding } = get();
    if (!playing) return;
    const total = totalUnits(mode, coding);
    const next = progress + dt * speed;
    if (next >= total) {
      set({ progress: total, playing: false });
    } else {
      set({ progress: next });
    }
  },

  setSequence: (coding) =>
    set({ coding, template: complement(coding), progress: 0, playing: false }),
}));
