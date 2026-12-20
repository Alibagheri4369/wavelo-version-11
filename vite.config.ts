import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-production-csp',
        apply: 'build',
        transformIndexHtml(html: string) {
          return html.replace(
            '<meta charset="UTF-8" />',
            `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${PRODUCTION_CSP}" />`
          );
        },
      },
    ],
    build: {
      target: 'es2022',
      cssMinify: true,
      modulePreload: { polyfill: false },
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('/node_modules/three/')) return 'vendor-three';
            if (
              id.includes('/node_modules/motion/') ||
              id.includes('/node_modules/framer-motion/')
            ) {
              return 'vendor-motion';
            }
            if (id.includes('/node_modules/lucide-react/')) return 'vendor-icons';
            return undefined;
          },
        },
      },
    },
    // Pre-bundle core React and Three.js dependencies for consistent module resolution in dev mode.
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'motion',
        'motion/react',
        'three',
        'three/addons/controls/OrbitControls.js',
        'three/addons/environments/RoomEnvironment.js',
        'three/addons/loaders/GLTFLoader.js',
        'three/addons/utils/SkeletonUtils.js',
      ],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: [
        ...(() => {
          try {
            return process.env.APP_URL
              ? [new URL(process.env.APP_URL).hostname]
              : [];
          } catch {
            return [];
          }
        })(),
        '.run.app',
        'localhost',
        '127.0.0.1',
        '0.0.0.0',
      ],
      fs: {
        strict: true,
        allow: [
          path.resolve(import.meta.dirname, 'src'),
          path.resolve(import.meta.dirname, 'public'),
          path.resolve(import.meta.dirname, 'index.html'),
          path.resolve(import.meta.dirname, 'node_modules'),
        ],
        deny: [
          '.env',
          '.env.*',
          '*.{crt,pem,key}',
          'package.json',
          'package-lock.json',
          'bun.lock',
          'bun.lockb',
          'tsconfig.json',
          'metadata.json',
          'vite.config.*',
          'server.*',
          '*.md',
          '.gitignore',
          '.git/**',
          '.aistudio/**',
        ],
      },
      // Control dev server hot-reload behavior via environment flag
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
