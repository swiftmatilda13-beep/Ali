import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  isLoading: boolean;
  createConversation: () => string;
  sendMessage: (content: string) => Promise<void>;
  deleteConversation: (id: string) => void;
  setActiveConversation: (id: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: [],
  activeConversationId: null,
  isLoading: false,

  createConversation: () => {
    const id = crypto.randomUUID?.() || Date.now().toString();
    const conversation: Conversation = {
      id,
      title: '新对话',
      messages: [],
    };
    set((state) => ({
      conversations: [conversation, ...state.conversations],
      activeConversationId: id,
    }));
    return id;
  },

  sendMessage: async (content: string) => {
    const { activeConversationId, conversations } = get();
    let convId = activeConversationId;

    if (!convId) {
      convId = get().createConversation();
    }

    const userMessage: Message = {
      id: crypto.randomUUID?.() || Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [...c.messages, userMessage],
              title: c.messages.length === 0 ? content.slice(0, 20) + (content.length > 20 ? '...' : '') : c.title,
            }
          : c
      ),
      isLoading: true,
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, conversationId: convId }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: crypto.randomUUID?.() || Date.now().toString(),
        role: 'assistant',
        content: data.reply || data.message || '抱歉，我暂时无法回答这个问题，请稍后再试。',
        timestamp: Date.now(),
      };

      set((state) => ({
        conversations: state.conversations.map((c) =>
          c.id === convId
            ? { ...c, messages: [...c.messages, assistantMessage] }
            : c
        ),
        isLoading: false,
      }));
    } catch {
      const assistantMessage: Message = {
        id: crypto.randomUUID?.() || Date.now().toString(),
        role: 'assistant',
        content: '抱歉，服务暂时不可用，请稍后再试。',
        timestamp: Date.now(),
      };

      set((state) => ({
        conversations: state.conversations.map((c) =>
          c.id === convId
            ? { ...c, messages: [...c.messages, assistantMessage] }
            : c
        ),
        isLoading: false,
      }));
    }
  },

  deleteConversation: (id: string) => {
    set((state) => {
      const filtered = state.conversations.filter((c) => c.id !== id);
      return {
        conversations: filtered,
        activeConversationId:
          state.activeConversationId === id
            ? filtered.length > 0
              ? filtered[0].id
              : null
            : state.activeConversationId,
      };
    });
  },

  setActiveConversation: (id: string) => {
    set({ activeConversationId: id });
  },
}));