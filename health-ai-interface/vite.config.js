import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: [
        // "react-icons",
        "@fortawesome/react-fontawesome",
        "@fortawesome/free-solid-svg-icons",
        // "react", // Add these to externalize React and other dependencies
        // "react-dom",
        // "react-icons/fa",
        // Add any other modules causing errors here
      ],
    },
  },
});
