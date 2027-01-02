import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const require = createRequire(import.meta.url)
const vitePrerenderPlugin = require('vite-plugin-prerender') as (
	options: Record<string, unknown>
) => Plugin
const Renderer = require('@prerenderer/renderer-puppeteer') as new (
	options: Record<string, unknown>
) => unknown

// https://vite.dev/config/
export default defineConfig({
	build: {
		// repo is public — ship sourcemaps so PSI/Lighthouse can resolve them
		sourcemap: true
	},
	plugins: [
		react(),
		vitePrerenderPlugin({
			staticDir: resolve(import.meta.dirname, 'dist'),
			server: { host: 'localhost' },
			renderer: new Renderer({
				headless: true,
				maxConcurrentRoutes: 1,
				executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
				args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
			}),
			routes: ['/', '/cookies', '/es/cookies']
		})
	],
})
