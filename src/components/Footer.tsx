import React from 'react';
import { Box, Text } from 'ink';

export default function Footer() {
  return (
    <Box paddingTop={1}>
      <Text dimColor>
        ↑/↓ or j/k: Select | Enter: Continue | Tab: Expand | q: Quit
      </Text>
    </Box>
  );
}
