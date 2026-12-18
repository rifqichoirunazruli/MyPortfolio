import { defineConfig } from 'astro/config';
// Semua path dibuat relatif, jadi bisa di-deploy di domain sendiri maupun subfolder GitHub Pages.
export default defineConfig({ build: { assetsPrefix: '.', inlineStylesheets: 'always' }, devToolbar: { enabled: false } });
