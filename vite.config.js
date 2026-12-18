import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// vite-plugin-svgr method
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig(({mode}) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), svgr()],
  base: mode === 'development' ? '' : '/extensif/'
}));
