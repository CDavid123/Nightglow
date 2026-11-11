// Throwaway preview of the Astryx theme. Not the Nightglow app.
import {defineConfig} from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  server: {fs: {allow: ['../..']}},
  build: {outDir: 'dist', emptyOutDir: true},
});
