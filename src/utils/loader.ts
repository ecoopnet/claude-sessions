import fs from 'fs';
import path from 'path';
import os from 'os';
import { Session, SessionData, MessageContent } from '../types/session.js';

function extractTextFromContent(content: string | MessageContent[]): string {
  if (typeof content === 'string') {
    return content;
  }

  if (Array.isArray(content)) {
    const textContent = content.find(c => c.type === 'text' && c.text);
    return textContent?.text || '';
  }

  return '';
}

export function loadSessions(currentDir: string): Session[] {
  const homeDir = os.homedir();
  // Claude Codeのパスエンコーディング:
  // / と . を - に置換
  // /Users/mi/Work/jp.marginalgains/path -> -Users-mi-Work-jp-marginalgains-path
  const encodedPath = currentDir.replace(/[/.]/g, '-');
  const projectDir = path.join(homeDir, '.claude', 'projects', encodedPath);

  if (!fs.existsSync(projectDir)) {
    return [];
  }

  const sessionFiles = fs.readdirSync(projectDir)
    .filter(f => f.endsWith('.jsonl') && !f.startsWith('agent-'));

  const sessions: Session[] = [];

  for (const file of sessionFiles) {
    const sessionId = file.replace('.jsonl', '');
    const filePath = path.join(projectDir, file);
    const lines = fs.readFileSync(filePath, 'utf-8')
      .split('\n')
      .filter(l => l.trim());

    let lastUserMessage = '';
    let lastAssistantMessage = '';
    let gitBranch = '';
    let cwd = currentDir;
    let lastTimestamp = new Date();

    for (const line of lines) {
      try {
        const data: SessionData = JSON.parse(line);

        if (data.gitBranch) {
          gitBranch = data.gitBranch;
        }

        if (data.cwd) {
          cwd = data.cwd;
        }

        if (data.timestamp) {
          lastTimestamp = new Date(data.timestamp);
        }

        // type: "user" のエントリ
        if (data.type === 'user' && data.message?.content) {
          const text = extractTextFromContent(data.message.content);
          if (text) {
            lastUserMessage = text.slice(0, 100);
          }
        }

        // type: "assistant" のエントリ
        if (data.type === 'assistant' && data.message?.content) {
          const text = extractTextFromContent(data.message.content);
          if (text) {
            lastAssistantMessage = text.slice(0, 100);
          }
        }
      } catch (err) {
        // Skip invalid lines
      }
    }

    sessions.push({
      id: sessionId,
      branch: gitBranch || 'main',
      cwd,
      status: 'inactive', // Will be updated by process detection
      lastUserMessage: lastUserMessage || 'No messages',
      lastAssistantMessage: lastAssistantMessage || 'No response',
      lastTimestamp,
    });
  }

  return sessions.sort((a, b) => b.lastTimestamp.getTime() - a.lastTimestamp.getTime());
}
