import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Add these to silence Rollup’s externalization error
      external: [
        "react-icons",
        "@fortawesome/react-fontawesome",
        "@fortawesome/free-solid-svg-icons"
      ],
    },
  },
});



