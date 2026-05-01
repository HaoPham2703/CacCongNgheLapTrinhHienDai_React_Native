import React from 'react';
import { useColorScheme } from 'react-native';
import { ThemeProvider as PaperProvider } from 'react-native-paper';
import { lightTheme, darkTheme } from './AppThemes';

interface Props {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: Props) {
  const colorScheme = useColorScheme();

  return (
    <PaperProvider theme={colorScheme === 'dark' ? darkTheme : lightTheme}>
      {children}
    </PaperProvider>
  );
}
