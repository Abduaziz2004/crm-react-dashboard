import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages'da /crm-react-dashboard/ yo'lida ishlashi uchun base belgilangan
export default defineConfig({
  plugins: [react()],
  base: './',
});
