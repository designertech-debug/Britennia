import { defineConfig } from 'vite';

// One HTML file per page, all at the repo root. Add each new page here so `npm run build` outputs it.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        'quality-and-manufacturing': 'quality-and-manufacturing.html',
      },
    },
  },
});
