import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { FeatureFlag } from './flags';

type FeatureFlagContextType = {
  flags: Record<FeatureFlag, boolean>;
  setFlag: (flag: FeatureFlag, value: boolean) => void;
};

const FeatureFlagContext = createContext<FeatureFlagContextType | null>(null);

const initialFlags: Record<FeatureFlag, boolean> = {
  new_search_ui: true,
};

export function FeatureFlagProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState(initialFlags);

  const setFlag = (flag: FeatureFlag, value: boolean) => {
    setFlags((prev) => ({
      ...prev,
      [flag]: value,
    }));
  };

  return (
    <FeatureFlagContext.Provider value={{ flags, setFlag }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlags() {
  const context = useContext(FeatureFlagContext);
  if (!context) {
    throw new Error('useFeatureFlags must be used within FeatureFlagProvider');
  }
  return context;
}
