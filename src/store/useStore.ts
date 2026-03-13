import { create } from 'zustand';

export type CursorVariant = 'default' | 'text' | 'play' | 'drag' | 'link' | 'hidden';

interface AppState {
  cursorVariant: CursorVariant;
  setCursorVariant: (variant: CursorVariant) => void;
  isMenuOpen: boolean;
  toggleMenu: () => void;
  setMenuOpen: (open: boolean) => void;
  loadingProgress: number;
  setLoadingProgress: (progress: number) => void;
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  vaultColor: string;
  setVaultColor: (color: string) => void;
  currentRoute: string;
  setCurrentRoute: (route: string) => void;
}

export const useStore = create<AppState>((set) => ({
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  setMenuOpen: (open) => set({ isMenuOpen: open }),
  loadingProgress: 0,
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
  isLoaded: false,
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),
  vaultColor: '#0a0a0a',
  setVaultColor: (color) => set({ vaultColor: color }),
  currentRoute: '/',
  setCurrentRoute: (route) => set({ currentRoute: route }),
}));
