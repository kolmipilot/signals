import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from https://kolmipilot.github.io/signals/
export default defineConfig({ base: '/signals/', plugins: [react()] });
