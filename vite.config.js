import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Nisbiy yo'l — GitHub Pages'da /crm-react-dashboard/ ostida ham ishlaydi
  base: './',
  build: {
    rollupOptions: {
      output: {
        // Kutubxonalarni alohida fayllarga ajratamiz: brauzer ularni keshlaydi,
        // ilova kodi o'zgarganda foydalanuvchi faqat kichik faylni qayta yuklaydi
        manualChunks: (id) => (id.includes('node_modules') ? 'vendor' : undefined),
      },
    },
    chunkSizeWarningLimit: 600,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
  },
});
