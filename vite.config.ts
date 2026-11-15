import {defineConfig} from 'vitest/config';

// Vite builds the site into dist/. It compiles TypeScript and JSX by itself,
// so no React plugin is needed. Vitest reads its settings from the same file.
export default defineConfig({
  // Relative paths, so the built site works from any folder or host.
  base: './',
  // Two pages: the game, and review.html for flipping through every puzzle while testing.
  build: {outDir: 'dist', emptyOutDir: true, rollupOptions: {input: {main: 'index.html', review: 'review.html'}}},
  // TEMPORARY TEST MODE: a new value at every `npm run dev`, so main.tsx can tell a new run and reset the saved games.
  define: {'import.meta.env.VITE_DEV_RUN': JSON.stringify(String(Date.now()))},
  test: {include: ['src/**/*.test.ts']},
});
