import { useState, useEffect, useRef } from 'react';
import { Send, Plus, Trash2, MessageSquare, Sparkles } from 'lucide-react';
import { useChatStore } from '@/store/chatStore';
import ChatBubble from '@/components/ChatBubble';

const quickQuestions = [
  '重疾险和医疗险有什么区别？',
  '我应该怎么配置保险？',
  '理赔流程是怎样的？',
  '给孩子买什么保险好？',
  '定期寿险有必要买吗？',
];

export default function Chat() {
  const {
    conversations,
    activeConversationId,
    isLoading,
    createConversation,
    sendMessage,
    deleteConversation,
    setActiveConversation,
  } = useChatStore();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeConversation = conversations.find((c) => c.id === activeConversationId);
  const messages = activeConversation?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    await sendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickQuestion = (q: string) => {
    setInput(q);
    inputRef.current?.focus();
  };

  return (
    <div className="flex h-[calc(100vh-96px)] gap-0">
      <div className="hidden md:flex md:flex-col md:w-[280px] border-r border-white/5 bg-[#0F1B2D]/50 rounded-l-xl">
        <div className="p-3">
          <button
            onClick={() => createConversation()}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-gradient-to-r from-[#D4A853] to-[#C49A43] text-[#0A1628] text-sm font-semibold hover:shadow-lg hover:shadow-[#D4A853]/20 transition-all"
          >
            <Plus className="h-4 w-4" />
            新对话
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-1">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setActiveConversation(conv.id)}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm ${
                conv.id === activeConversationId
                  ? 'bg-white/8 text-[#D4A853]'
                  : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2 truncate flex-1 min-w-0">
                <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{conv.title}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteConversation(conv.id);
                }}
                className="opacity-0 group-hover:opacity-100 text-[#64748B] hover:text-red-400 transition-all shrink-0 ml-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          {conversations.length === 0 && (
            <p className="text-xs text-[#64748B] text-center py-8">暂无对话记录</p>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {messages.length === 0 && !isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A853]/20 to-[#C49A43]/10 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-[#D4A853]" />
              </div>
              <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2 font-['Noto_Serif_SC']">
                你好，我是蚁小保
              </h3>
              <p className="text-sm text-[#94A3B8] max-w-sm">
                我是你的专属保险智能顾问，可以帮你解答保险相关问题、分析产品、提供投保建议。试试问我吧！
              </p>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <ChatBubble
                  key={msg.id}
                  role={msg.role}
                  content={msg.content}
                  timestamp={msg.timestamp}
                />
              ))}
              {isLoading && <ChatBubble role="assistant" content="" timestamp={Date.now()} isTyping />}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleQuickQuestion(q)}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-[#94A3B8] hover:border-[#D4A853]/30 hover:text-[#D4A853] hover:bg-[#D4A853]/5 transition-all"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入你的问题..."
              disabled={isLoading}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#D4A853]/40 transition-colors disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="btn-gold p-2.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}