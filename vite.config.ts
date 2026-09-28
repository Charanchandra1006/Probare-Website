import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function wgslPlugin(): Plugin {
  return {
    name: 'vite-plugin-wgsl',
    transform(code, id) {
      if (id.endsWith('.wgsl')) {
        let finalCode = code;
        if (code.includes('import')) {
          const common = `
const PI: f32 = 3.141592653589793;
const G: f32 = 9.81;

fn cmul(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

fn wrapCoord(coord: vec2i, N: i32) -> vec2u {
  let wrapped = (coord % vec2i(N) + vec2i(N)) % vec2i(N);
  return vec2u(wrapped);
}

fn wrapLoad(tex: texture_2d<f32>, coord: vec2i, N: i32) -> vec4f {
  return textureLoad(tex, wrapCoord(coord, N), 0);
}
`;
          finalCode = code.replace(/import\s+\{[^}]*\}\s+from\s+"[^"]+";/g, common);
        }
        return {
          code: `export default ${JSON.stringify(finalCode)};`,
          map: null
        };
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), wgslPlugin()],
});
