const express = require("express");
const cors = require("cors"); // used to enable cross-origin resource sharing
const helmet = require("helmet"); // used to set security headers
const morgan = require("morgan"); // used to log HTTP requests
const mongoSanitize = require("express-mongo-sanitize"); // used to prevent NoSQL injection attacks
const rateLimit = require("express-rate-limit"); // used to limit the rate of requests
const { param } = require("express-validator"); // used to validate request parameters

const { errorHandler, notFoundHandler } = require("./middleware/error.middleware");
const logger = require("./utils/logger");

// ─── Controllers ───────────────────────────────────────────────────────────────
const authController     = require("./controllers/auth.controller");
const serviceController  = require("./controllers/service.controller");
const bookingController  = require("./controllers/booking.controller");
const earningsController = require("./controllers/earnings.controller");
const withdrawController = require("./controllers/withdraw.controller");
const chatController     = require("./controllers/chat.controller");

// ─── Middlewares ───────────────────────────────────────────────────────────────
const authMiddleware                     = require("./middleware/auth.middleware");
const { vendorOnlyMiddleware }           = require("./middleware/vendor.middleware");
const validate                           = require("./middleware/validate.middleware");

// ─── Validations ───────────────────────────────────────────────────────────────
const { registerValidation, loginValidation }              = require("./validations/auth.validation");
const { createServiceValidation, updateServiceValidation } = require("./validations/service.validation");
const { bookingStatusValidation, rejectBookingValidation } = require("./validations/booking.validation");
const { withdrawRequestValidation, sendMessageValidation } = require("./validations/withdraw.validation");

const app = express();

// ─── Security Headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS policy: origin ${origin} not allowed`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ─── Rate Limiting ─────────────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please try again later" },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Please try again in 15 minutes" },
});

app.use(globalLimiter);

// ─── Body Parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ─── NoSQL Injection Sanitization ─────────────────────────────────────────────
app.use(mongoSanitize());

// ─── HTTP Request Logging ──────────────────────────────────────────────────────
if (process.env.NODE_ENV !== "test") {
  app.use(
    morgan("combined", {
      stream: { write: (msg) => logger.info(msg.trim()) },
    })
  );
}

// ─── API Prefix & Param Validators ────────────────────────────────────────────
const API = "/api/v1";

const serviceIdParam = [param("id").isMongoId().withMessage("Invalid service ID")];
const userIdParam    = [param("userId").isMongoId().withMessage("Invalid user ID")];

// ══════════════════════════════════════════════════════════════════════════════
//  ROOT — GET /api/v1
// ══════════════════════════════════════════════════════════════════════════════
app.get(`${API}`, (req, res) => {
  res.status(200).json({
    success: true,
    message: "API v1 is working 🚀",
  });
});

// ── Health check ──────────────────────────────────────────────────────────────
app.get(`${API}/health`, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// ══════════════════════════════════════════════════════════════════════════════
//  AUTH — /api/v1/auth
// ══════════════════════════════════════════════════════════════════════════════
app.post(`${API}/auth/register`, authLimiter, registerValidation, validate, authController.register);
app.post(`${API}/auth/login`,    authLimiter, loginValidation,    validate, authController.login);
app.get(`${API}/auth/me`,        authMiddleware,                            authController.getMe);

// ══════════════════════════════════════════════════════════════════════════════
//  SERVICES — /api/v1/services
// ══════════════════════════════════════════════════════════════════════════════
app.post(`${API}/services`,             authMiddleware, vendorOnlyMiddleware, createServiceValidation,              validate, serviceController.create);
app.get(`${API}/services`,              authMiddleware, vendorOnlyMiddleware,                                                 serviceController.getAll);
app.get(`${API}/services/:id`,          authMiddleware, vendorOnlyMiddleware, serviceIdParam,                       validate, serviceController.getOne);
app.put(`${API}/services/:id`,          authMiddleware, vendorOnlyMiddleware, serviceIdParam, updateServiceValidation, validate, serviceController.update);
app.delete(`${API}/services/:id`,       authMiddleware, vendorOnlyMiddleware, serviceIdParam,                       validate, serviceController.remove);
app.patch(`${API}/services/toggle/:id`, authMiddleware, vendorOnlyMiddleware, serviceIdParam,                       validate, serviceController.toggleStatus);

// ══════════════════════════════════════════════════════════════════════════════
//  BOOKINGS — /api/v1/bookings
// ══════════════════════════════════════════════════════════════════════════════
app.get(`${API}/bookings`,               authMiddleware, vendorOnlyMiddleware,                                                   bookingController.getAll);
app.get(`${API}/bookings/:id`,           authMiddleware, vendorOnlyMiddleware, bookingStatusValidation,  validate,               bookingController.getOne);
app.patch(`${API}/bookings/approve/:id`, authMiddleware, vendorOnlyMiddleware, bookingStatusValidation,  validate,               bookingController.approve);
app.patch(`${API}/bookings/reject/:id`,  authMiddleware, vendorOnlyMiddleware, rejectBookingValidation,  validate,               bookingController.reject);
app.patch(`${API}/bookings/complete/:id`,authMiddleware, vendorOnlyMiddleware, bookingStatusValidation,  validate,               bookingController.complete);

// ══════════════════════════════════════════════════════════════════════════════
//  EARNINGS — /api/v1/earnings
// ══════════════════════════════════════════════════════════════════════════════
app.get(`${API}/earnings/summary`,      authMiddleware, vendorOnlyMiddleware, earningsController.getSummary);
app.get(`${API}/earnings/transactions`, authMiddleware, vendorOnlyMiddleware, earningsController.getTransactions);

// ══════════════════════════════════════════════════════════════════════════════
//  WITHDRAW — /api/v1/withdraw
// ══════════════════════════════════════════════════════════════════════════════
app.post(`${API}/withdraw`, authMiddleware, vendorOnlyMiddleware, withdrawRequestValidation, validate, withdrawController.requestWithdraw);
app.get(`${API}/withdraw`,  authMiddleware, vendorOnlyMiddleware,                                      withdrawController.getHistory);

// ══════════════════════════════════════════════════════════════════════════════
//  CHAT — /api/v1/chat
// ══════════════════════════════════════════════════════════════════════════════
app.post(`${API}/chat/send`,         authMiddleware, sendMessageValidation, validate, chatController.send);
app.get(`${API}/chat/conversations`, authMiddleware,                                 chatController.getConversationList);
app.get(`${API}/chat/:userId`,       authMiddleware, userIdParam, validate,          chatController.getConversation);

// ─── 404 & Error Handling ──────────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
