import type { FeatureFlag } from './flags';
import { useFeatureFlags } from './FeatureFlagProvider';

type Props = {
  flag: FeatureFlag;
  label: string;
};

export function FeatureFlagToggle({ flag, label }: Props) {
  const { flags, setFlag } = useFeatureFlags();

  return (
    <label style={{ display: 'block', marginBottom: 8 }}>
      <input
        type='checkbox'
        checked={flags[flag]}
        onChange={(e) => setFlag(flag, e.target.checked)}
      />{' '}
      {label}
    </label>
  );
}
