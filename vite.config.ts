import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { viteSingleFile } from "vite-plugin-singlefile";

// O código, os estilos e as letras ficam dentro do index.html: assim o manual abre com dois cliques, sem servidor e
// sem Internet. As capturas ficam ao lado, em `ecras`.
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  build: { target: "es2023" },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
