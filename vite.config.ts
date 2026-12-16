import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies static portfolio assets (vanilla scripts, images, certificates,
      // resume, icons, .nojekyll, and src/assets) into dist/ so production builds work identically.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const copyTargets = [
            '.nojekyll',
            'content.js',
            'script.js',
            'style.css',
            'images',
            'certificates',
            'resume',
            'assets',
            'src/assets',
          ];
          for (const rel of copyTargets) {
            const srcPath = path.resolve(__dirname, rel);
            const destPath = path.resolve(distDir, rel);
            if (fs.existsSync(srcPath)) {
              fs.mkdirSync(path.dirname(destPath), {recursive: true});
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
