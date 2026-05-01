import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

const ONBOARDING_KEY = 'studygo_onboarding_seen';

export default function OnboardingScreen() {
  const router = useRouter();

  const handleContinue = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    router.replace('/(auth)/login');
  };

  return (
    <LinearGradient
      colors={['#ffe8d6', '#f3d9ff', '#ffffff']}
      locations={[0, 0.45, 1]}
      style={styles.container}
    >
      <Text style={styles.brand}>StudyGo</Text>

      <LinearGradient
        colors={['#c89aff', '#a378ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.tagRight}>
          <Text style={styles.tagText}>Your Productivity{'\n'}Starts Here</Text>
        </View>
        <View style={styles.tagLeft}>
          <Text style={styles.tagTextLight}>Your Productivity{'\n'}Starts Here</Text>
        </View>
      </LinearGradient>

      <Text style={styles.headline}>Thrilled to Join{'\n'}Your Learning Journey!</Text>
      <Text style={styles.subtext}>
        Excited to join your journey, making learning easy and fun as we reach
        goals together.
      </Text>

      <View style={styles.ctaRow}>
        <Pressable
          style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaPressed]}
          onPress={handleContinue}
        >
          <View style={styles.checkCircle}>
            <Text style={styles.checkText}>v</Text>
          </View>
          <Text style={styles.ctaText}>Continue</Text>
        </Pressable>
        <Text style={styles.arrowDark}>{'>'}</Text>
        <Text style={styles.arrowLight}>{'>'}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 34,
    paddingBottom: 28,
  },
  brand: {
    textAlign: 'center',
    color: '#6b3df5',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 18,
  },
  hero: {
    height: 230,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 28,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 18,
  },
  tagRight: {
    position: 'absolute',
    top: 90,
    right: 8,
    backgroundColor: '#ffd54a',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagLeft: {
    position: 'absolute',
    bottom: 14,
    left: 8,
    backgroundColor: '#ff8a5b',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1f1b2e',
    lineHeight: 13,
  },
  tagTextLight: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ffffff',
    lineHeight: 13,
  },
  headline: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '700',
    color: '#1f1b2e',
    lineHeight: 34,
  },
  subtext: {
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 14,
    fontSize: 11,
    color: '#6b6580',
    lineHeight: 16,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 22,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#6b3df5',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  ctaPressed: {
    transform: [{ translateY: -2 }],
    backgroundColor: '#5a2ee6',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: '#6b3df5',
    fontSize: 10,
    fontWeight: '800',
    lineHeight: 11,
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  arrowDark: {
    color: '#6b3df5',
    fontWeight: '700',
    fontSize: 18,
  },
  arrowLight: {
    color: '#b8a9ff',
    fontWeight: '700',
    fontSize: 18,
  },
});
