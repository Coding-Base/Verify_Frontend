// vite.config.js
import { defineConfig } from 'vite';

export default async () => {
  // dynamically import the ESM-only plugin
  const pluginReact = (await import('@vitejs/plugin-react')).default;

  return defineConfig({
    plugins: [pluginReact()],
    // keep other config options you had...
  });
};
