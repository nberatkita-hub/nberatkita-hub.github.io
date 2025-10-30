import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Set base to '/' for root directory deployment (GitHub Pages custom domain or Replit)
  // If deploying to GitHub Pages at username.github.io/repo-name/, change to '/repo-name/'
  base: mode === 'production' ? '/' : '/',
  
  server: {
    host: "0.0.0.0",  // Allow all hosts for Replit
    port: 5000,        // Replit webview port
    strictPort: true,
  },
  
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  
  // Optimize build for GitHub Pages
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
}));
