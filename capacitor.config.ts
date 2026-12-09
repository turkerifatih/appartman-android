import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.appartman.mobile',
  appName: 'Appartman',
  webDir: 'dist',
  ios: { contentInset: 'automatic' },
  android: { allowMixedContent: false }
};

export default config;
