import { readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const manifest = readFileSync('manifest.yml', 'utf8');
const version = manifest.match(/^version: (\S+)$/m)?.[1];
if (!version) throw new Error('manifest.yml has no version');

// Serves the released version at /version.json.
const versionFile = (): Plugin => {
  const source = JSON.stringify({ version });
  return {
    name: 'version-file',
    configureServer(server) {
      server.middlewares.use('/version.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.end(source);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source });
    },
  };
};

export default defineConfig({
  plugins: [react(), tailwindcss(), versionFile()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(version),
  },
});
