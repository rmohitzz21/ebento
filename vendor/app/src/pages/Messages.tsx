import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  ArrowLeft
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui-custom/EmptyState';
import { conversations, messages as initialMessages } from '@/data/messages';
import type { Message } from '@/types';
import { cn } from '@/lib/utils';

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = conversations.find(c => c.id === selectedConversation);
  const currentMessages = selectedConversation ? messages[selectedConversation] || [] : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      conversationId: selectedConversation,
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      isRead: false
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation]: [...(prev[selectedConversation] || []), message]
    }));
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="h-[calc(100vh-140px)] bg-white rounded-[28px] shadow-[0_18px_40px_rgba(27,27,47,0.10)] overflow-hidden">
      <div className="flex h-full">
        {/* Left Sidebar - Conversation List */}
        <div className={cn(
          "w-full md:w-80 border-r border-[#E7E7EF] flex flex-col",
          selectedConversation && "hidden md:flex"
        )}>
          {/* Header */}
          <div className="p-4 border-b border-[#E7E7EF]">
            <h1 className="text-xl font-semibold text-[#1B1B2F] mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
              <Input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
              />
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-[#6B6B82]">No conversations found</p>
              </div>
            ) : (
              filteredConversations.map((conversation, index) => (
                <motion.button
                  key={conversation.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-4 text-left hover:bg-[#F8F8FC] transition-colors border-b border-[#E7E7EF]",
                    selectedConversation === conversation.id && "bg-[#F3F0FF]"
                  )}
                >
                  <div className="relative">
                    <img
                      src={conversation.participantAvatar}
                      alt={conversation.participantName}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    {conversation.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={cn(
                        "font-medium truncate",
                        conversation.unreadCount > 0 ? "text-[#1B1B2F]" : "text-[#1B1B2F]"
                      )}>
                        {conversation.participantName}
                      </p>
                      <span className="text-xs text-[#6B6B82]">
                        {formatTime(conversation.lastMessageTime)}
                      </span>
                    </div>
                    <p className={cn(
                      "text-sm truncate",
                      conversation.unreadCount > 0 ? "text-[#1B1B2F] font-medium" : "text-[#6B6B82]"
                    )}>
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#6E56F8] text-white text-xs flex items-center justify-center flex-shrink-0">
                      {conversation.unreadCount}
                    </span>
                  )}
                </motion.button>
              ))
            )}
          </div>
        </div>

        {/* Right Side - Chat */}
        <div className={cn(
          "flex-1 flex flex-col",
          !selectedConversation && "hidden md:flex"
        )}>
          {selectedConversation && currentConversation ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 border-b border-[#E7E7EF]">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden p-2 rounded-lg hover:bg-[#F8F8FC]"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="relative">
                    <img
                      src={currentConversation.participantAvatar}
                      alt={currentConversation.participantName}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    {currentConversation.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-[#1B1B2F]">{currentConversation.participantName}</p>
                    <p className="text-xs text-[#6B6B82]">
                      {currentConversation.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                    <Phone className="w-5 h-5 text-[#6B6B82]" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                    <Video className="w-5 h-5 text-[#6B6B82]" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                    <MoreVertical className="w-5 h-5 text-[#6B6B82]" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {currentMessages.map((message, index) => {
                    const isVendor = message.senderId === 'vendor';
                    const showDate = index === 0 || 
                      formatDate(message.timestamp) !== formatDate(currentMessages[index - 1].timestamp);

                    return (
                      <div key={message.id}>
                        {showDate && (
                          <div className="flex justify-center my-4">
                            <span className="text-xs text-[#6B6B82] bg-[#F8F8FC] px-3 py-1 rounded-full">
                              {formatDate(message.timestamp)}
                            </span>
                          </div>
                        )}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            "flex gap-3",
                            isVendor ? "flex-row-reverse" : "flex-row"
                          )}
                        >
                          {!isVendor && (
                            <img
                              src={message.senderAvatar}
                              alt={message.senderName}
                              className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
                            />
                          )}
                          <div className={cn(
                            "max-w-[70%]",
                            isVendor && "items-end"
                          )}>
                            <div className={cn(
                              "px-4 py-2.5 rounded-2xl",
                              isVendor
                                ? "bg-[#6E56F8] text-white rounded-br-md"
                                : "bg-white border border-[#E7E7EF] text-[#1B1B2F] rounded-bl-md"
                            )}>
                              <p className="text-sm">{message.content}</p>
                            </div>
                            <div className={cn(
                              "flex items-center gap-1 mt-1",
                              isVendor ? "justify-end" : "justify-start"
                            )}>
                              <span className="text-xs text-[#6B6B82]">
                                {formatTime(message.timestamp)}
                              </span>
                              {isVendor && (
                                message.isRead ? (
                                  <CheckCheck className="w-3 h-3 text-[#6E56F8]" />
                                ) : (
                                  <Check className="w-3 h-3 text-[#6B6B82]" />
                                )
                              )}
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Composer */}
              <div className="p-4 border-t border-[#E7E7EF]">
                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                    <Paperclip className="w-5 h-5 text-[#6B6B82]" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[#F8F8FC] transition-colors">
                    <Smile className="w-5 h-5 text-[#6B6B82]" />
                  </button>
                  <Input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1 h-11 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="h-11 w-11 p-0 rounded-xl bg-[#6E56F8] hover:bg-[#5a45e0] text-white disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={Send}
              title="Select a conversation"
              description="Choose a conversation from the list to start chatting"
            />
          )}
        </div>
      </div>
    </div>
  );
}
