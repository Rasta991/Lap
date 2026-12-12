import { create } from 'zustand';
import type { Phase } from './types';

interface AppStore {
  phase: Phase;
  lidOpen: number;
  focused: boolean;
  setPhase: (p: Phase) => void;
  setLidOpen: (v: number) => void;
  setFocused: (v: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  phase: 'desk',
  lidOpen: 0,
  focused: false,
  setPhase: (phase) => set({ phase }),
  setLidOpen: (lidOpen) => set({ lidOpen }),
  setFocused: (focused) => set({ focused }),
}));
