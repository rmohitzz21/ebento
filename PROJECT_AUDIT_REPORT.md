# Project Audit Report

## Current Architecture Overview
The current MERN stack architecture is designed as a multi-client system with separate frontends for `admin` and `vendor`, along with a monolithic Node.js/Express backend physically located inside the `vendor/server` directory. 

While the fundamental backend setup (Express, MongoDB, MVC pattern) is solid and implements industry-standard middleware, the architecture suffers from an incomplete implementation. The business logic is appropriately abstracted into a `services/` layer, keeping controllers thin. However, the system currently functions solely as a "Vendor" backend combined with an Admin UI that relies entirely on mock data. A unified workspace/monorepo approach (e.g., Nx or Turborepo) is missing, leading to severe code duplication across the frontend clients. The `server` folder is misplaced inside the vendor app instead of sitting at the project root. 

## Authentication Status
- **Signup for User & Vendor:** ❌ Incomplete. The registration endpoint exists, but the `user.model.js` hardcodes the default role to `VENDOR` (`ROLES.VENDOR`). There is no mechanism to differentiate User vs. Vendor vs. Admin signup.
- **Admin Login:** ❌ Missing. No secure admin login logic or dedicated endpoints are present in the backend. 
- **JWT Implementation:** ✅ Implemented. Tokens are correctly signed and verified via `auth.middleware.js`.
- **Role-based Middleware:** ⚠️ Partially implemented. `vendorOnlyMiddleware` successfully guards vendor routes, but User and Admin role verifications are missing from the routing layer. The generic `authorize(...roles)` factory is defined but severely underutilized.
- **Protected Routes:** ✅ Properly handled using `authMiddleware`.
- **Password Hashing:** ✅ Implemented using `bcryptjs` in the Mongoose pre-save hook.
- **Tokens Securely Stored:** ⚠️ The backend generates tokens but relies on the client to store them (typically in local storage). For production, `HttpOnly` cookies should be leveraged to mitigate XSS vulnerabilities.
- **Logout Handling:** ❌ Missing or improperly handled. No endpoint exists to invalidate JWTs or refresh tokens securely (e.g., cookie clearing or token blacklisting).

## Authorization Status
- **Vendor accessing Admin routes:** ⚠️ Prevented implicitly because Admin routes **do not exist** on the backend.
- **User accessing Vendor routes:** ✅ Prevented by `vendorOnlyMiddleware`.
- **Role Validation in Backend:** ⚠️ `vendorOnlyMiddleware` correctly checks for `ROLES.VENDOR` and `VENDOR_STATUS.APPROVED`.
- **Sensitive APIs Protected:** ✅ Financial and service modification routes restrict access to authenticated vendors only.

## CRUD Status
**Vendor: (Mostly Complete)**
- Services CRUD: ✅ Fully implemented (`service.routes.js`).
- Booking status update: ✅ Implemented (approve, reject, complete).
- Earnings fetch: ✅ Implemented (`earnings.routes.js`).
- Withdraw request: ✅ Implemented (`withdraw.routes.js`).

**Admin: (Completely Missing in Backend)**
- Vendor approval: ❌ Missing backend API.
- User management: ❌ Missing backend API.
- Category management: ❌ Missing backend API. 
- Booking monitoring: ❌ Missing backend API.
- Withdraw approval: ❌ Missing backend API.
- Platform analytics: ❌ Missing backend API (Admin frontend relies entirely on mock data).

**User: (Completely Missing in Backend)**
- Signup/Login segment: ❌ Missing distinct user registration.
- Browse services: ❌ Missing (Current GET `/services` route is restricted to Vendors only).
- Book service: ❌ Missing (No POST `/bookings` route exists).
- View booking history: ❌ Missing User-facing endpoint.

## Database Design Issues
- **Single Users Collection with Role Field:** ✅ Implemented properly (`ROLES` enum is used).
- **Relations Linked with ObjectId:** ✅ Implemented across models (`booking.model.js` and `service.model.js`).
- **Indexes Added:** ✅ Good indexing on `email`, `status`, and `role` in the User model.
- **Timestamps Enabled:** ✅ Enabled (`timestamps: true` in schema options).
- **Soft Delete Implemented:** ❌ Missing. Objects are hard-deleted. A `deletedAt` field or `isActive` flag should be introduced to prevent data loss or referential integrity breaking (e.g., when deleting a service associated with past bookings).

## Security Issues
- **Input Validation:** ✅ Excellent. Leverages `express-validator` rigorously.
- **Duplicate Email Prevention:** ✅ Unique index configured in MongoDB (`user.model.js`) and checked in auth logic.
- **Rate Limiting:** ✅ Global rate limit and Auth-specific rate limits exist.
- **CORS Configured:** ✅ Yes, standard configuration implemented validating against `CLIENT_URL`.
- **Helmet Used:** ✅ Implemented.
- **Environment Variables:** ✅ Secured and separated (`.env`).
- **Hardcoded Secrets:** ✅ None found. Uses `process.env`.
- **NoSQL Injection:** ✅ Handled effectively using `express-mongo-sanitize`.

## Performance Improvements
- **Pagination:** ❌ Not explicitly enforced at the route-level validators. Missing pagination can cause severe memory bloat on routes like `GET /services` or `GET /bookings`.
- **Filtering & Search:** ⚠️ Basic filtering lacks optimized compound indexes for complex queries.
- **N+1 Populate Issues:** ⚠️ Potential bottleneck. Ensure `.lean()` is used on read-heavy routes and `$lookup` aggregations for complex joins instead of multiple nested `.populate()` calls.

## Missing Features
1. **User Portal APIs:** Endpoints to view available services, search categories, and create bookings interactively.
2. **Admin Portal APIs:** Vendor approvals, category CRUD, system analytics, and withdrawal processing are completely absent from the Node layer.
3. **Soft Delete Mechanism:** Needs to be integrated at the schema level logic for `Services`, `Users`, and `Vendors`.
4. **Token Refresh Mechanism:** Missing full handling to auto-refresh access tokens without forcing re-login.
5. **Forgot/Reset Password Flow:** Crucial production feature completely absent.
6. **Payment Integration:** Stripe/PayPal integration for secure transaction handling.

## Recommended Fixes
1. **Relocate Backend:** Move the `server` folder out of the `vendor` directory into the root, as it is meant to serve the Admin and Users as well, not just Vendors.
2. **Implement User & Admin Role Workflows:** Fix user registration to assign proper roles dynamically. Create `admin.routes.js` and `user.routes.js`.
3. **Remove Admin Mock Data:** Connect the `admin/app` frontend to real backend API endpoints.
4. **Implement User Booking Journey:** Create public and user-protected endpoints in `services` and `bookings` so customers can browse and purchase.
5. **Security Enhancements:** Move JWT to secure `HttpOnly` cookies to protect against XSS.

## Refactoring Suggestions
- **Monorepo Setup:** The `admin` and `vendor` frontends currently duplicate significant UI components, utilities, and CSS configurations. Convert the project to a Monorepo tool like **Turborepo** or **Nx** to create shared packages for UI components (e.g., buttons, tables), types, and hooks. This completely eliminates UI duplication.
- **Centralize Constants:** Centralize shared Enums and validation schemas between the frontend clients and the backend to ensure type safety.

## Production Readiness Checklist
- [x] Security headers and sanitization
- [x] Basic authentication & hashing
- [ ] Admin dashboard backend integration
- [ ] User booking workflow
- [ ] Payment gateway integration (Stripe/PayPal missing)
- [ ] Global Error Monitoring (Sentry)
- [ ] Proper CI/CD pipeline
- [ ] Cloud storage for images (AWS S3 / Cloudinary)
- [ ] Email/Notification service (SendGrid / Twilio)

## Final Score (Out of 10)
**Score: 4/10**
*Reasoning:* The backend setup, middleware, and vendor module are well-written. The codebase enforces standard practices like validation, sanitization, hashing, and JWT creation natively. However, the system is less than halfway done. Missing user log-ins/workflows, an completely mocked admin interface with missing endpoints, missing payment gateways, and fragmented frontend projects prevent it from being anywhere near production-ready. 

## Step-by-Step Improvement Plan

1. **Phase 1: Restructure Repository**
   - Extract the `server/` directory out of the `vendor/` folder into the root directory.
   - Set up a Monorepo (pnpm workspaces or Turborepo) to share `shadcn/ui` components between `admin` and `vendor` clients.

2. **Phase 2: Complete the Admin Backend**
   - Build `admin.routes.js` using the existing `authorize("ADMIN")` middleware.
   - Implement vendor approval status changing, withdraw request handling, and user management controllers.

3. **Phase 3: Develop the User Application Workflow**
   - Implement user-facing endpoints `GET /api/v1/services/public` for browsing without forcing `vendorOnlyMiddleware`.
   - Implement `POST /api/v1/bookings` for authenticated `.role === 'USER'` accounts to book services.

4. **Phase 4: Database Enhancements**
   - Introduce `mongoose-delete` plugin for unified soft-deletion flags.
   - Refactor `Mongoose.populate()` queries dynamically to rely on `.lean()` for faster frontend parsing.

5. **Phase 5: Production Implementations**
   - Implement Cloudinary/S3 for proper vendor document and service image uploading.
   - Integrate Stripe for Escrow payouts and Booking payments.
   - Replace local storage JWT persistence with `HttpOnly` secure cookies.
   - Implement email verification and password reset workflows.
