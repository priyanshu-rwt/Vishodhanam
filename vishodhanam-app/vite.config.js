import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Local Vite dev plugin that executes Vercel-style /api/*.js handlers directly
 * so npm run dev works seamlessly for Blynk proxy, leads, videos, and auth.
 */
function localApiPlugin() {
  return {
    name: 'vishodhanam-local-api',
    configureServer(server) {
      const routes = {
        '/api/bin-telemetry': './api/bin-telemetry.js',
        '/api/bin-logs': './api/bin-logs.js',
        '/api/admin-auth': './api/admin-auth.js',
        '/api/leads': './api/leads.js',
        '/api/newsletter': './api/newsletter.js',
        '/api/videos': './api/videos.js',
        '/api/bins': './api/bins.js',
      };

      server.middlewares.use(async (req, res, next) => {
        const cleanPath = (req.url || '').split('?')[0];
        const moduleRel = routes[cleanPath];
        if (!moduleRel) return next();

        try {
          const absPath = path.resolve(__dirname, moduleRel);
          const mod = await import(`${absPath}?t=${Date.now()}`);
          await mod.default(req, res);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  Object.assign(process.env, env);

  return {
    plugins: [react(), localApiPlugin()],
  };
});
