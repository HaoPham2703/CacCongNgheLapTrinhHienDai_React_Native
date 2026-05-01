import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import { fontConfig } from './fontConfig';

export const lightTheme = {
  ...MD3LightTheme,
  fonts: configureFonts({ config: fontConfig, isV3: false }),
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6B3DF5',
    secondary: '#FF6584',
    accent: '#43E97B',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#1f1b2e',
    placeholder: '#6b6580',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  fonts: configureFonts({ config: fontConfig, isV3: false }),
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#6B3DF5',
    secondary: '#FF6584',
    accent: '#43E97B',
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    placeholder: '#6b6580',
  },
};
