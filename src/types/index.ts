export interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant";
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: Date;
}

export interface InterviewQuestion {
  id: string;
  category: string;
  question: string;
  answerFramework: string;
  createdAt: Date;
}

export interface ResumeAnalysis {
  matchScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  mappedProjects: ProjectMapping[];
}

export interface ProjectMapping {
  projectName: string;
  aiInsuranceSkills: string[];
  interviewTalkingPoints: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  wechatId: string;
}
