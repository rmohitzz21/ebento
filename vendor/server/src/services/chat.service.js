const mongoose = require("mongoose");
const Message = require("../models/message.model");
const User = require("../models/user.model");
const ApiError = require("../utils/apiError");
const { parsePagination, buildPaginationMeta } = require("../utils/pagination");

/**
 * Send a message from one user to another.
 * Validates that the receiver exists.
 */
const sendMessage = async (senderId, receiverId, messageText) => {
  if (senderId.toString() === receiverId.toString()) {
    throw ApiError.badRequest("You cannot send a message to yourself");
  }

  const receiver = await User.findById(receiverId);
  if (!receiver) throw ApiError.notFound("Recipient not found");

  const message = await Message.create({
    senderId,
    receiverId,
    message: messageText,
  });

  return message.populate([
    { path: "senderId", select: "name email" },
    { path: "receiverId", select: "name email" },
  ]);
};

/**
 * Get full conversation between two users, paginated.
 * Messages sorted oldest-first for chat display.
 */
const getConversation = async (currentUserId, otherUserId, query) => {
  if (!mongoose.Types.ObjectId.isValid(otherUserId)) {
    throw ApiError.badRequest("Invalid user ID");
  }

  const other = await User.findById(otherUserId).select("name email");
  if (!other) throw ApiError.notFound("User not found");

  const { page, limit, skip } = parsePagination(query);

  const filter = {
    $or: [
      { senderId: currentUserId, receiverId: otherUserId },
      { senderId: otherUserId, receiverId: currentUserId },
    ],
  };

  const [messages, total] = await Promise.all([
    Message.find(filter)
      .populate("senderId", "name email")
      .populate("receiverId", "name email")
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit),
    Message.countDocuments(filter),
  ]);

  // Mark unread messages sent to current user as read
  await Message.updateMany(
    { senderId: otherUserId, receiverId: currentUserId, isRead: false },
    { $set: { isRead: true, readAt: new Date() } }
  );

  return { participant: other, messages, pagination: buildPaginationMeta(total, page, limit) };
};

/**
 * Get list of unique conversations for the current user.
 * Returns the last message and participant info for each thread.
 */
const getConversationList = async (currentUserId) => {
  const conversations = await Message.aggregate([
    {
      $match: {
        $or: [
          { senderId: new mongoose.Types.ObjectId(currentUserId) },
          { receiverId: new mongoose.Types.ObjectId(currentUserId) },
        ],
      },
    },
    // Normalize participant ID as "the other person"
    {
      $addFields: {
        participantId: {
          $cond: [
            { $eq: ["$senderId", new mongoose.Types.ObjectId(currentUserId)] },
            "$receiverId",
            "$senderId",
          ],
        },
      },
    },
    { $sort: { createdAt: -1 } },
    // Group by participant to get last message per conversation
    {
      $group: {
        _id: "$participantId",
        lastMessage: { $first: "$message" },
        lastMessageAt: { $first: "$createdAt" },
        unreadCount: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $eq: ["$receiverId", new mongoose.Types.ObjectId(currentUserId)] },
                  { $eq: ["$isRead", false] },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },
    { $sort: { lastMessageAt: -1 } },
    // Lookup participant details
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "participant",
      },
    },
    { $unwind: "$participant" },
    {
      $project: {
        _id: 0,
        participantId: "$_id",
        "participant.name": 1,
        "participant.email": 1,
        lastMessage: 1,
        lastMessageAt: 1,
        unreadCount: 1,
      },
    },
  ]);

  return conversations;
};

module.exports = { sendMessage, getConversation, getConversationList };
