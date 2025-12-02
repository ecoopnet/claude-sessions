import React from 'react';
import { Box } from 'ink';
import { Session } from '../types/session.js';
import SessionRow from './SessionRow.js';

interface Props {
  sessions: Session[];
  selectedIndex: number;
  expanded: Set<number>;
}

export default function SessionList({ sessions, selectedIndex, expanded }: Props) {
  return (
    <Box flexDirection="column" paddingTop={1}>
      {sessions.map((session, index) => (
        <SessionRow
          key={session.id}
          session={session}
          isSelected={index === selectedIndex}
          isExpanded={expanded.has(index)}
        />
      ))}
    </Box>
  );
}
