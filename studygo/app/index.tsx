import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/features/auth/hooks/useAuth';

const ONBOARDING_KEY = 'studygo_onboarding_seen';

export default function Index() {
  const { isAuthenticated, isInitialized } = useAuth();
  const [onboardingSeen, setOnboardingSeen] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(ONBOARDING_KEY).then((value) => {
      setOnboardingSeen(value === 'true');
    });
  }, []);

  if (!isInitialized || onboardingSeen === null) {
    return null;
  }

  if (!onboardingSeen) {
    return <Redirect href="/onboarding" />;
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
