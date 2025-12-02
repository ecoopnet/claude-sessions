import { execSync } from 'child_process';
import { Session, SessionStatus } from '../types/session.js';

export function detectRunningProcesses(): Set<string> {
  try {
    const output = execSync('ps aux | grep "claude" | grep -v grep', { encoding: 'utf-8' });
    const lines = output.split('\n').filter(l => l.trim());

    const cwds = new Set<string>();
    for (const line of lines) {
      // Extract cwd from process list if possible
      // This is a simplified version - might need adjustment
      const match = line.match(/\s(\/[^\s]+)/);
      if (match) {
        cwds.add(match[1]);
      }
    }

    return cwds;
  } catch (err) {
    return new Set();
  }
}

export function updateSessionStatuses(sessions: Session[]): Session[] {
  const runningCwds = detectRunningProcesses();

  return sessions.map(session => {
    const isRunning = runningCwds.has(session.cwd);
    let status: SessionStatus = 'inactive';

    if (isRunning) {
      // Check if waiting for user or still running
      // If last message was from assistant, it's waiting for user
      status = session.lastAssistantMessage ? 'waiting' : 'running';
    }

    return { ...session, status };
  });
}
