import type { ReactNode } from 'react';
import type { FeatureFlag } from './flags';
import { useFeatureFlag } from './useFeatureFlag';

type FeatureProps = {
  flag: FeatureFlag;
  on: ReactNode;
  off: ReactNode;
};

export function Feature({ flag, on, off }: FeatureProps) {
  const enabled = useFeatureFlag(flag);
  return <>{enabled ? on : off}</>;
}
