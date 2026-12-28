import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

/**
 * Em produção, `/api/frete` é uma função serverless da Vercel.
 * Este plugin executa a mesma função no `npm run dev`, para que o
 * simulador de frete funcione localmente (token em `.env.local`).
 */
function devApi(): Plugin {
  return {
    name: "dev-api",
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), "MELHOR_ENVIO_"));

      server.middlewares.use("/api/frete", async (req, res) => {
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);

          const handlers = await server.ssrLoadModule("/api/frete.ts");
          const handler = handlers[req.method ?? "GET"] as
            | ((request: Request) => Promise<Response>)
            | undefined;

          const response = handler
            ? await handler(
                new Request("http://localhost/api/frete", {
                  method: req.method,
                  headers: { "Content-Type": "application/json" },
                  body: Buffer.concat(chunks),
                }),
              )
            : new Response(JSON.stringify({ error: "invalid_request" }), { status: 405 });

          res.statusCode = response.status;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(await response.text());
        } catch (error) {
          console.error(error);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: "provider_error" }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
