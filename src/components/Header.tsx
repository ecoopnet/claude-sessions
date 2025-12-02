import React from 'react';
import { Box, Text } from 'ink';

interface Props {
  currentDir: string;
  sessionCount: number;
}

export default function Header({ currentDir, sessionCount }: Props) {
  return (
    <Box flexDirection="column" borderStyle="round" borderColor="cyan">
      <Box paddingX={1}>
        <Text bold color="cyan">
          Claude Sessions
        </Text>
      </Box>
      <Box paddingX={1}>
        <Text dimColor>Path: </Text>
        <Text>{currentDir}</Text>
      </Box>
      <Box paddingX={1}>
        <Text dimColor>Sessions: </Text>
        <Text color="green">{sessionCount}</Text>
      </Box>
    </Box>
  );
}
