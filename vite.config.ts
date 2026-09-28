import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function wgslPlugin(): Plugin {
  return {
    name: 'vite-plugin-wgsl',
    transform(code, id) {
      if (id.endsWith('.wgsl')) {
        return {
          code: `export default ${JSON.stringify(code)};`,
          map: null
        };
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), wgslPlugin()],
});
