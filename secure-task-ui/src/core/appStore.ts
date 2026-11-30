import { create } from 'zustand';
import type { AppController } from './AppController';

interface AppStore {
  controller: AppController | null;
  revision: number;
  setController: (controller: AppController) => void;
  sync: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  controller: null,
  revision: 0,
  setController: (controller) => set({ controller, revision: 0 }),
  sync: () => set((state) => ({ revision: state.revision + 1 })),
}));
