const chatService = require("../services/chat.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const send = asyncHandler(async (req, res) => {
  const { receiverId, message } = req.body;
  const sent = await chatService.sendMessage(req.user._id, receiverId, message);
  return new ApiResponse(201, "Message sent", { message: sent }).send(res);
});

const getConversation = asyncHandler(async (req, res) => {
  const result = await chatService.getConversation(
    req.user._id,
    req.params.userId,
    req.query
  );
  return new ApiResponse(200, "Conversation fetched", result).send(res);
});

const getConversationList = asyncHandler(async (req, res) => {
  const conversations = await chatService.getConversationList(req.user._id);
  return new ApiResponse(200, "Conversation list fetched", { conversations }).send(res);
});

module.exports = { send, getConversation, getConversationList };
