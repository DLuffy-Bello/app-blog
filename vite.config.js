import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
export default defineConfig({
    plugins: [
        react(),
        tsconfigPaths(),
    ],
    resolve: {
        alias: {
            '@': '/src',
            '@assets': '/src/assets',
            '@components': '/src/components',
            '@pages': '/src/pages',
            '@hooks': '/src/hooks',
            '@utils': '/src/utils',
            '@services': '/src/services',
            '@styles': '/src/styles',
            '@interfaces': '/src/interfaces',
            '@constants': '/src/constants'
        },
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json']
    },
    css: {
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler',
                silenceDeprecations: ['legacy-js-api'],
                additionalData: `
          @tailwind base;
          @tailwind components;
          @tailwind utilities;
        `
            }
        }
    }
});
