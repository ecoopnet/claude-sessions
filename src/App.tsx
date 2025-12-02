import React, { useState, useEffect } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { loadSessions } from './utils/loader.js';
import { updateSessionStatuses } from './utils/process.js';
import Header from './components/Header.js';
import SessionList from './components/SessionList.js';
import Footer from './components/Footer.js';
import { Session } from './types/session.js';
import { spawn } from 'child_process';

export default function App() {
  const { exit } = useApp();
  const currentDir = process.cwd();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Load sessions on mount
    const loadedSessions = loadSessions(currentDir);
    const sessionsWithStatus = updateSessionStatuses(loadedSessions);
    setSessions(sessionsWithStatus);

    // Refresh status every 3 seconds
    const interval = setInterval(() => {
      setSessions(prevSessions => updateSessionStatuses(prevSessions));
    }, 3000);

    return () => clearInterval(interval);
  }, [currentDir]);

  useInput((input, key) => {
    if (input === 'q') {
      exit();
      return;
    }

    if (key.upArrow || input === 'k') {
      setSelectedIndex(prev => Math.max(0, prev - 1));
    }

    if (key.downArrow || input === 'j') {
      setSelectedIndex(prev => Math.min(sessions.length - 1, prev + 1));
    }

    if (key.tab) {
      setExpanded(prev => {
        const next = new Set(prev);
        if (next.has(selectedIndex)) {
          next.delete(selectedIndex);
        } else {
          next.add(selectedIndex);
        }
        return next;
      });
    }

    if (key.return) {
      const selectedSession = sessions[selectedIndex];
      if (selectedSession) {
        // Continue session
        const child = spawn('claude', [], {
          cwd: selectedSession.cwd,
          stdio: 'inherit',
          detached: true,
        });

        child.unref();
        exit();
      }
    }
  });

  if (sessions.length === 0) {
    return (
      <Box flexDirection="column">
        <Header currentDir={currentDir} sessionCount={0} />
        <Box paddingTop={1} paddingX={1}>
          <Text>No sessions found in this directory.</Text>
        </Box>
        <Footer />
      </Box>
    );
  }

  return (
    <Box flexDirection="column">
      <Header currentDir={currentDir} sessionCount={sessions.length} />
      <SessionList sessions={sessions} selectedIndex={selectedIndex} expanded={expanded} />
      <Footer />
    </Box>
  );
}
