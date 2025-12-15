import { FeatureFlagProvider } from './featureFlags/FeatureFlagProvider';
import { Feature } from './featureFlags/Feature';
import { FeatureFlagToggle } from './featureFlags/FeatureFlagToggle';
import { FLAGS } from './featureFlags/flags';
import { SearchV1 } from './features/search/SearchV1';
import { SearchV2 } from './features/search/SearchV2';

function App() {
  return (
    <FeatureFlagProvider>
      <div className='app'>
        <h2>Feature Flags Demo</h2>

        <div className='controls'>
          <FeatureFlagToggle
            flag={FLAGS.NEW_SEARCH_UI}
            label='Enable New Search UI'
          />
        </div>

        <div className='feature-box'>
          <Feature
            flag={FLAGS.NEW_SEARCH_UI}
            on={<SearchV2 />}
            off={<SearchV1 />}
          />
        </div>
      </div>
    </FeatureFlagProvider>
  );
}

export default App;
