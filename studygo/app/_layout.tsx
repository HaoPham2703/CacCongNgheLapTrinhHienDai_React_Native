import { useEffect, useState } from 'react';
import { Stack, SplashScreen } from 'expo-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useAuth } from '../src/features/auth/hooks/useAuth';
import { ThemeProvider } from '../src/core/themes/ThemeProvider';
import { applyGlobalMontserratFont } from '../src/core/themes/globalFonts';

import { store, persistor } from '../src/store';

SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const { isInitialized } = useAuth();
  const [appIsReady, setAppIsReady] = useState(false);
  const [fontsLoaded] = useFonts({
    Montserrat_200ExtraLight: require('@expo-google-fonts/montserrat/200ExtraLight/Montserrat_200ExtraLight.ttf'),
    Montserrat_300Light: require('@expo-google-fonts/montserrat/300Light/Montserrat_300Light.ttf'),
    Montserrat_400Regular: require('@expo-google-fonts/montserrat/400Regular/Montserrat_400Regular.ttf'),
    Montserrat_500Medium: require('@expo-google-fonts/montserrat/500Medium/Montserrat_500Medium.ttf'),
    Montserrat_700Bold: require('@expo-google-fonts/montserrat/700Bold/Montserrat_700Bold.ttf'),
  });

  useEffect(() => {
    if (isInitialized && fontsLoaded) {
      applyGlobalMontserratFont();
      setAppIsReady(true);
      SplashScreen.hideAsync();
    }
  }, [isInitialized, fontsLoaded]);

  if (!appIsReady) {
    return null;
  }

  return (
    <ThemeProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RootLayoutContent />
      </PersistGate>
    </Provider>
  );
}
