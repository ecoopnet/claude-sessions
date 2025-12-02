export type SessionStatus = 'running' | 'waiting' | 'inactive';

export interface Message {
  role: 'user' | 'assistant';
  content: string | MessageContent[];
  timestamp: string;
}

export interface MessageContent {
  type: string;
  text?: string;
}

export interface SessionData {
  sessionId: string;
  gitBranch: string;
  cwd: string;
  message?: {
    role: 'user' | 'assistant';
    content: string | MessageContent[];
  };
  timestamp: string;
  type?: string;
}

export interface Session {
  id: string;
  branch: string;
  cwd: string;
  status: SessionStatus;
  lastUserMessage: string;
  lastAssistantMessage: string;
  lastTimestamp: Date;
}
