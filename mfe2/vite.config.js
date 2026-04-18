// mf2/vite.config.js

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
        name: 'remoteApp',
        filename: 'remoteEntry.js',
        exposes: {
            './RemoteApp': './src/App.jsx',
            './CountContext': './src/context/CountContext.jsx',
        },
        shared: {
          'react': {singleton: true}, 
          'react-dom': {singleton: true}
        },
    }),
    {
      name: 'vite-plugin-notify-host-on-rebuild',
      apply(config, { command }) {
        return Boolean(command === 'build' && config.build?.watch);
      },
      async buildEnd(error) {
        if (!error) {
          try {
            await fetch('http://localhost:5000/__fullReload');
          } catch (e) {
            console.log(`Error in Remote: ${e}`)
          }
        }
      },
    }
  ],
  server: {
    port: 5001,
    strictPort: true,
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})
