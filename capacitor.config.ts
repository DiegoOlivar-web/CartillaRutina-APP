import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bunkerxtreme.cartilla',
  appName: 'Cartilla de Rutina',
  webDir: 'build',
  server: {
    androidScheme: 'https' ,
    hostname: 'localhost'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
};

export default config;
