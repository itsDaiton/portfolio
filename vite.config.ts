import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

// Serves the deployed version at /version.json.
const versionFile = (version: string): Plugin => {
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

export default defineConfig(({ mode }) => {
  // GitHub Actions sets GITHUB_SHA. Local builds are "portfolio-dev".
  const { GITHUB_SHA } = loadEnv(mode, '.', 'GITHUB_SHA');
  const version = `portfolio-${GITHUB_SHA?.slice(0, 7) ?? 'dev'}`;

  return {
    plugins: [react(), tailwindcss(), versionFile(version)],
    define: {
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(version),
    },
  };
});
