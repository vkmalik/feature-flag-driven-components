import type { FeatureFlag } from './flags';
import { useFeatureFlags } from './FeatureFlagProvider';

export function useFeatureFlag(flag: FeatureFlag): boolean {
  const { flags } = useFeatureFlags();
  return Boolean(flags[flag]);
}
