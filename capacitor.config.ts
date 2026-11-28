import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.whereismybus.bsrtc',
  appName: 'Where Is My Bus',
  webDir: 'dist',
  android: {
    backgroundColor: '#521C8E',
    allowMixedContent: true,
  },
};

export default config;
