import express from "express";
import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config({ quiet: true });
const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOG_DIR = path.resolve(__dirname, "../../logs");
const PROXY_ERROR_LOG_FILE = path.join(LOG_DIR, "proxy-errors.log");

const logProxyErrorToFile = ({ serviceName, req, err, target }) => {
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });

    const logLine = JSON.stringify({
      timestamp: new Date().toISOString(),
      service: serviceName,
      method: req.method,
      url: req.originalUrl,
      target,
      code: err.code || "UNKNOWN",
      message: err.message
    });

    fs.appendFile(PROXY_ERROR_LOG_FILE, `${logLine}\n`, (writeErr) => {
      if (writeErr) {
        console.error(`[gateway] failed writing proxy error log: ${writeErr.message}`);
      }
    });
  } catch (fileErr) {
    console.error(`[gateway] failed creating proxy error log dir: ${fileErr.message}`);
  }
};

const createServiceProxy = (serviceName, target, serviceBasePath) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: (path) => {
      const suffix = path === "/" ? "" : path;
      return `${serviceBasePath}${suffix}`;
    },
    on: {
      proxyReq: (proxyReq, req) => {
        // express.json() consumes the request stream; this restores body for proxied POST/PUT/PATCH
        fixRequestBody(proxyReq, req);
        console.log(
          `[gateway] ${serviceName} proxy ${req.method} ${req.originalUrl} -> ${target}${proxyReq.path}`
        );
      },
      proxyRes: (proxyRes, req) => {
        console.log(
          `[gateway] ${serviceName} response ${proxyRes.statusCode} for ${req.method} ${req.originalUrl}`
        );
      },
      error: (err, req, res) => {
        console.error(
          `[gateway] ${serviceName} proxy error for ${req.method} ${req.originalUrl}: ${err.code || "UNKNOWN"} ${err.message}`
        );
        logProxyErrorToFile({ serviceName, req, err, target });

        if (!res.headersSent) {
          res.status(502).json({
            message: `${serviceName} is unavailable`,
            error: err.code || "PROXY_ERROR"
          });
        }
      }
    }
  });

/* BLOG SERVICE */

router.use(
  "/blogs",
  createServiceProxy("blog-service", process.env.BLOG_SERVICE, "/api/blogs")
);

/* CAREER SERVICE */

router.use(
  "/careers",
  createServiceProxy("career-service", process.env.CAREER_SERVICE, "/api/careers")
);

/* AUTH SERVICE */

router.use(
  "/auth",
  createServiceProxy("auth-service", process.env.AUTH_SERVICE, "/api/auth")
);

export default router;
