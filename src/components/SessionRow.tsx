import React from 'react';
import { Box, Text } from 'ink';
import { Session } from '../types/session.js';

interface Props {
  session: Session;
  isSelected: boolean;
  isExpanded: boolean;
}

export default function SessionRow({ session, isSelected, isExpanded }: Props) {
  const statusSymbol = session.status === 'running' ? '●' : session.status === 'waiting' ? '○' : '✕';
  const statusColor = session.status === 'running' ? 'green' : session.status === 'waiting' ? 'yellow' : 'gray';

  return (
    <Box flexDirection="column" borderStyle={isSelected ? 'single' : undefined} borderColor={isSelected ? 'blue' : undefined}>
      <Box paddingX={1}>
        <Text color={statusColor}>{statusSymbol}</Text>
        <Text dimColor={!isSelected}> {session.id.slice(0, 8)} </Text>
        <Text dimColor={!isSelected} color="cyan"> {session.branch.padEnd(15).slice(0, 15)} </Text>
        {!isExpanded && (
          <Text dimColor={!isSelected}>U: {session.lastUserMessage.slice(0, 50)}</Text>
        )}
      </Box>
      {isExpanded && (
        <Box flexDirection="column" paddingX={2} paddingY={0}>
          <Box>
            <Text color="blue">User: </Text>
            <Text>{session.lastUserMessage}</Text>
          </Box>
          <Box>
            <Text color="green">Assistant: </Text>
            <Text>{session.lastAssistantMessage}</Text>
          </Box>
        </Box>
      )}
    </Box>
  );
}
