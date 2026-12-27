import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { rptoFormsApi } from "./server/rptoFormsApi.mjs";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      rptoFormsApi({
        url: env.RPTO_FORMS_URL,
        secret: env.RPTO_FORMS_SECRET,
      }),
    ],
    server: {
      host: "localhost",
    },
  };
});