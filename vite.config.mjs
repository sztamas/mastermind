import {defineConfig} from 'vite'

export default defineConfig({
  // Relative URLs in the built index.html: the app is served from /demos/mastermind/,
  // not from the root.
  base: './',

  // Classic JSX (React.createElement), as React 0.14 needs; every component file
  // imports React itself.
  esbuild: {jsx: 'transform'},

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['test/setup.js'],
    include: ['test/**/*-spec.js']
  }
})
