import { defineConfig } from 'rolldown';

const dev = process.env.ROLLDOWN_WATCH === 'true';

export default defineConfig({
  input: 'src/air-quality-card.ts',
  tsconfig: './tsconfig.json',
  transform: {
    define: {
      __CARD_VERSION__: JSON.stringify(process.env.CARD_VERSION || 'dev'),
    },
  },
  output: {
    file: 'air-quality-card.js',
    format: 'es',
    sourcemap: dev,
    minify: !dev,
    comments: {
      legal: false,
      annotation: false,
      jsdoc: false,
    },
  },
  plugins: [
    {
      name: 'patch-lit-html',
      renderChunk(code) {
        return {
          code: code.replace(/\/-->\/g/g, '/--!?>/g'),
          map: null,
        };
      },
    },
  ],
});
