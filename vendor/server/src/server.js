require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const logger = require("./utils/logger");

const PORT = process.env.PORT || 5000;

// ─── Unhandled Rejection Safety Net ──────────────────────────────────────────
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Promise Rejection at: ${promise}, reason: ${reason}`);
  // Give the server time to finish pending requests before exiting
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  logger.error(`Uncaught Exception: ${err.message}\n${err.stack}`);
  process.exit(1);
});

// ─── Graceful Shutdown ────────────────────────────────────────────────────────
const gracefulShutdown = (signal) => {
  logger.info(`${signal} received. Shutting down gracefully...`);
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// ─── Boot Sequence ────────────────────────────────────────────────────────────
const boot = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    logger.info(`API Base: http://localhost:${PORT}/api/v1`);
  });

  // Expose server for graceful shutdown
  global.server = server;
  return server;
};

const server = boot().catch((err) => {
  logger.error(`Failed to start server: ${err.message}`);
  process.exit(1);
});

module.exports = server;
