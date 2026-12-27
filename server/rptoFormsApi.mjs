export function rptoFormsApi({ url, secret }) {
  const attempts = new Map();

  return {
    name: "rpto-forms-api",
    apply: "serve",

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split("?")[0] !== "/api/rpto-forms") {
          return next();
        }

        function reply(status, data) {
          if (res.writableEnded || res.destroyed) return;

          res.statusCode = status;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.setHeader("Cache-Control", "no-store");
          res.end(JSON.stringify(data));
        }

        if (req.method !== "POST") {
          return reply(405, {
            ok: false,
            code: "METHOD",
            error: "POST requests only.",
          });
        }

        if (req.headers.origin !== `http://${req.headers.host}`) {
          return reply(403, {
            ok: false,
            code: "ORIGIN",
            error: "Request origin is not allowed.",
          });
        }

        if (
          !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url || "") ||
          !secret ||
          secret.length < 32
        ) {
          return reply(503, {
            ok: false,
            code: "CONFIG",
            error: "Complete .env.local settings and restart npm run dev.",
          });
        }

        // Basic development-server rate limiting.
        const now = Date.now();

        for (const [key, entry] of attempts) {
          if (entry.expires <= now) attempts.delete(key);
        }

        const ip = req.socket.remoteAddress || "local";
        const entry = attempts.get(ip) || {
          count: 0,
          expires: now + 60_000,
        };

        entry.count++;
        attempts.set(ip, entry);

        if (entry.count > 12) {
          return reply(429, {
            ok: false,
            code: "RATE_LIMIT",
            error: "Too many attempts. Wait one minute before retrying.",
          });
        }

        let payload;

        try {
          const chunks = [];
          let size = 0;

          for await (const chunk of req) {
            size += chunk.length;

            if (size > 32 * 1024) {
              return reply(413, {
                ok: false,
                code: "VALIDATION",
                error: "The request is too large.",
              });
            }

            chunks.push(chunk);
          }

          payload = JSON.parse(
            Buffer.concat(chunks).toString("utf8")
          );

          if (
            !payload ||
            !["enrollment", "helpdesk"].includes(payload.type) ||
            typeof payload.requestId !== "string" ||
            !payload.fields ||
            typeof payload.fields !== "object" ||
            Array.isArray(payload.fields)
          ) {
            throw new Error("Invalid payload");
          }
        } catch {
          return reply(400, {
            ok: false,
            code: "VALIDATION",
            error: "Invalid form data.",
          });
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 60_000);

        try {
          const googleResponse = await fetch(url, {
            method: "POST",
            redirect: "follow",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              secret,
              type: payload.type,
              requestId: payload.requestId,
              fields: payload.fields,
            }),
            signal: controller.signal,
          });

          if (!googleResponse.ok) {
            throw new Error("Google returned an HTTP error");
          }

          const result = await googleResponse.json();

          if (typeof result.ok !== "boolean") {
            throw new Error("Unexpected response");
          }

          if (result.ok && result.reference !== payload.requestId) {
            throw new Error("Reference mismatch");
          }

          return reply(
            result.ok ? 200 : result.code === "VALIDATION" ? 400 : 503,
            result
          );
        } catch {
          return reply(502, {
            ok: false,
            code: "UNCONFIRMED",
            error:
              "Could not confirm saving. Check the Apps Script deployment, then retry the same submission.",
          });
        } finally {
          clearTimeout(timeout);
        }
      });
    },
  };
}