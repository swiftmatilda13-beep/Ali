interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isTyping?: boolean;
}

function formatTime(ts: number) {
  const date = new Date(ts);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

export default function ChatBubble({ role, content, timestamp, isTyping }: ChatBubbleProps) {
  if (isTyping) {
    return (
      <div className="flex justify-start mb-4">
        <div className="glass-card px-4 py-3 max-w-[80%]">
          <div className="flex items-center gap-1.5 h-5">
            <span className="w-1.5 h-1.5 bg-[#D4A853] rounded-full animate-typing-dot" style={{ animationDelay: '0s' }} />
            <span className="w-1.5 h-1.5 bg-[#D4A853] rounded-full animate-typing-dot" style={{ animationDelay: '0.2s' }} />
            <span className="w-1.5 h-1.5 bg-[#D4A853] rounded-full animate-typing-dot" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    );
  }

  if (role === 'user') {
    return (
      <div className="flex justify-end mb-4">
        <div className="max-w-[80%]">
          <div className="bg-gradient-to-r from-[#D4A853] to-[#C49A43] text-[#0A1628] px-4 py-2.5 rounded-2xl rounded-br-md text-sm leading-relaxed font-medium">
            {content}
          </div>
          <p className="text-[10px] text-[#64748B] text-right mt-1 mr-1">
            {formatTime(timestamp)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-[80%]">
        <div className="glass-card px-4 py-2.5 rounded-2xl rounded-bl-md text-sm leading-relaxed text-[#F1F5F9]">
          {content}
        </div>
        <p className="text-[10px] text-[#64748B] mt-1 ml-1">
          {formatTime(timestamp)}
        </p>
      </div>
    </div>
  );
}