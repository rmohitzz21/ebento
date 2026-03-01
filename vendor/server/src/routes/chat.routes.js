const router = require("express").Router();
const chatController = require("../controllers/chat.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const { sendMessageValidation } = require("../validations/withdraw.validation");
const { param } = require("express-validator");

// Chat routes require any authenticated user (not vendor-only, users can also chat)
router.use(authMiddleware);

const userIdValidation = [
  param("userId").isMongoId().withMessage("Invalid user ID"),
];

// POST /chat/send
router.post("/send", sendMessageValidation, validate, chatController.send);

// GET  /chat/conversations  — list all conversations
router.get("/conversations", chatController.getConversationList);

// GET  /chat/:userId  — full conversation with a specific user
router.get("/:userId", userIdValidation, validate, chatController.getConversation);

module.exports = router;
