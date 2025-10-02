import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom'
  },
  resolve: {
    alias: {
      // Handle absolute imports like "src/..."
      src: path.resolve(__dirname, './src')
    }
  }
});
