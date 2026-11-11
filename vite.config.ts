import {defineConfig} from 'vitest/config';

// Vite builds the site into dist/. It compiles TypeScript and JSX by itself,
// so no React plugin is needed. Vitest reads its settings from the same file.
export default defineConfig({
  // Relative paths, so the built site works from any folder or host.
  base: './',
  build: {outDir: 'dist', emptyOutDir: true},
  test: {include: ['src/**/*.test.ts']},
});
