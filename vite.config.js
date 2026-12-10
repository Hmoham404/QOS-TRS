import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { pwaBuild } from './scripts/pwa-build.js';
import rhPointageHandler from './api/rh-pointage.js';
import qualitySortingHandler from './api/quality-sorting.js';
import qualityDefectsHandler from './api/quality-defects.js';
const rhPointageApi = () => ({
  name: 'rh-pointage-api',
  configureServer(server) {
    // Load server modules through Vite so API edits follow the same refresh as the UI.
    for (const route of ['rh-pointage','quality-defects','quality-sorting']) server.middlewares.use(`/api/${route}`,async(req,res,next)=>{
      try {const {default:handler}=await server.ssrLoadModule(`/api/${route}.js`);await handler(req,res);}
      catch(error) {next(error);}
    });
  },
  configurePreviewServer(server) { server.middlewares.use('/api/rh-pointage', rhPointageHandler); server.middlewares.use('/api/quality-defects', qualityDefectsHandler); server.middlewares.use('/api/quality-sorting', qualitySortingHandler); },
});
export default defineConfig(({mode}) => {
  const env=loadEnv(mode,process.cwd(),'VITE_');
  const qualityEnv=loadEnv(mode,process.cwd(),'QUALITY_');
  for (const name of ['QUALITY_SUPABASE_URL','QUALITY_SUPABASE_PUBLISHABLE_KEY']) if (qualityEnv[name] && !process.env[name]) process.env[name]=qualityEnv[name];
  const cloud=Boolean(env.VITE_SUPABASE_URL || env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY);
  return {
    plugins:[react(),tailwindcss(),pwaBuild(),rhPointageApi()],
    resolve:{alias:{'@seed':fileURLToPath(new URL(cloud?'./src/empty-seed.json':'./src/seed.json',import.meta.url))}},
    server:{port:5173,strictPort:true},
    build:{rollupOptions:{output:{
      onlyExplicitManualChunks:true,
      manualChunks(id) {
        const path=id.replaceAll('\\','/');
        if (/\/node_modules\/(react|react-dom|scheduler)\//.test(path)) return 'react';
        if (path.includes('/node_modules/recharts/')) return 'charts';
        if (path.includes('/node_modules/@supabase/')) return 'supabase';
      },
    }}},
  };
});
