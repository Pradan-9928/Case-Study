import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// This is the settings file Vite reads to know how to build your app.
// You should not need to change anything in here.
export default defineConfig({
  plugins: [react()],
});
