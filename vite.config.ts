import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';

// A simple Vite plugin to mock the vercel serverless function locally
const vercelApiMock = (): Plugin => {
  return {
    name: 'vercel-api-mock',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/genai' && req.method === 'POST') {
          // parse body
          let body = '';
          req.on('data', chunk => {
            body += chunk.toString();
          });
          req.on('end', async () => {
            req.body = body ? JSON.parse(body) : {};
            try {
              const handler = await import('./api/genai.js');

              // We need to mock res.status().json()
              const mockRes = {
                status: (code: number) => {
                  res.statusCode = code;
                  return {
                    json: (data: any) => {
                      res.setHeader('Content-Type', 'application/json');
                      res.end(JSON.stringify(data));
                    }
                  }
                }
              };

              await handler.default(req, mockRes);
            } catch (err) {
              console.error(err);
              res.statusCode = 500;
              res.end('Internal Server Error');
            }
          });
          return;
        }
        next();
      });
    },
  };
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    root: '.',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), vercelApiMock()],
    assetsInclude: ['**/*.glb'],
    resolve: {
      alias: [
        { find: '@', replacement: path.resolve(__dirname, './') }
      ]
    },
    build: {
      outDir: 'dist',
      minify: 'esbuild',
    },
    define: {
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
    }
  };
});
