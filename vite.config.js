import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({ plugins: [react(), VitePWA({ registerType: 'autoUpdate', manifest: { name: 'Nhịp — Theo dõi hoạt động', short_name: 'Nhịp', description: 'Theo dõi hoạt động nhanh, riêng tư', theme_color: '#f7faf9', background_color: '#f7faf9', display: 'standalone', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }] } })] });
