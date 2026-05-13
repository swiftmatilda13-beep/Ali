import { create } from 'zustand';
import type { ChatMessage, ChatSession } from '@/types';

interface ChatState {
  sessions: ChatSession[];
  currentSessionId: string | null;
  messages: ChatMessage[];
  isLoading: boolean;
  
  addSession: (title: string) => void;
  setCurrentSession: (id: string) => void;
  addMessage: (content: string, role: 'user' | 'assistant') => void;
  setMessages: (messages: ChatMessage[]) => void;
  setLoading: (loading: boolean) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  sessions: [],
  currentSessionId: null,
  messages: [],
  isLoading: false,
  
  addSession: (title) => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title,
      messages: [],
      createdAt: new Date(),
    };
    set((state) => ({
      sessions: [newSession, ...state.sessions],
      currentSessionId: newSession.id,
      messages: [],
    }));
  },
  
  setCurrentSession: (id) => {
    const session = get().sessions.find((s) => s.id === id);
    set({
      currentSessionId: id,
      messages: session?.messages || [],
    });
  },
  
  addMessage: (content, role) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      role,
      createdAt: new Date(),
    };
    set((state) => {
      const updatedMessages = [...state.messages, newMessage];
      if (state.currentSessionId) {
        const sessionIndex = state.sessions.findIndex(
          (s) => s.id === state.currentSessionId
        );
        if (sessionIndex !== -1) {
          const updatedSessions = [...state.sessions];
          updatedSessions[sessionIndex] = {
            ...updatedSessions[sessionIndex],
            messages: updatedMessages,
            title: role === 'user' ? content.slice(0, 30) + (content.length > 30 ? '...' : '') : updatedSessions[sessionIndex].title,
          };
          return { messages: updatedMessages, sessions: updatedSessions };
        }
      }
      return { messages: updatedMessages };
    });
  },
  
  setMessages: (messages) => {
    set({ messages });
  },
  
  setLoading: (loading) => {
    set({ isLoading: loading });
  },
  
  clearMessages: () => {
    set({ messages: [] });
  },
}));
