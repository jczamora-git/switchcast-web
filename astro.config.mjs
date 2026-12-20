import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { switchcastSitemapIntegration } from './scripts/sitemap-integration.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const loadedEnv = loadEnv(process.env.NODE_ENV || 'production', __dirname, 'PUBLIC_');
const assistantVisible =
  (process.env.PUBLIC_ASSISTANT_VISIBLE ?? loadedEnv.PUBLIC_ASSISTANT_VISIBLE) === 'true';

const assistantWidgetPath = path.resolve(__dirname, 'src/components/AssistantWidget.astro');
const assistantDisabledPath = path.resolve(__dirname, 'src/components/AssistantWidgetDisabled.astro');

// https://astro.build/config
export default defineConfig({
  site: 'https://switchcast.jeiziproductions.com',
  output: 'static',
  build: {
    format: 'directory'
  },
  vite: assistantVisible
    ? {}
    : {
        resolve: {
          alias: [
            { find: assistantWidgetPath, replacement: assistantDisabledPath },
            { find: '../components/AssistantWidget.astro', replacement: assistantDisabledPath }
          ]
        }
      },
  integrations: [
    switchcastSitemapIntegration({ origin: 'https://switchcast.jeiziproductions.com' })
  ]
});
