import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { AppController } from './AppController';
import { useAppStore } from './appStore';

const AppContext = createContext<AppController | null>(null);

export function AppProvider({ children, controller }: { children: ReactNode; controller: AppController }) {
  useEffect(() => {
    useAppStore.getState().setController(controller);
    return controller.subscribe(() => useAppStore.getState().sync());
  }, [controller]);

  return <AppContext.Provider value={controller}>{children}</AppContext.Provider>;
}

export function useAppController() {
  const context = useContext(AppContext);
  useAppStore((state) => state.revision);

  if (!context) {
    throw new Error('useAppController must be used within an AppProvider');
  }

  return context;
}
