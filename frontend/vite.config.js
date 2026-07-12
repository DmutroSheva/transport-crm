import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(() => {
  const repositoryName =
    process.env.GITHUB_REPOSITORY?.split('/')[1]

  const base =
    process.env.GITHUB_ACTIONS === 'true' &&
    repositoryName
      ? `/${repositoryName}/`
      : '/'

  return {
    base,

    plugins: [
      vue(),

      vuetify({
        autoImport: true,
      }),
    ],

    resolve: {
      alias: {
        '@': fileURLToPath(
          new URL('./src', import.meta.url),
        ),
      },
    },

    server: {
      host: '0.0.0.0',
      port: 5173,
    },

    preview: {
      host: '0.0.0.0',
      port: 4173,
    },
  }
  
})