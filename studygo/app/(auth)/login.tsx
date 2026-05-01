import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/features/auth/hooks/useAuth';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading, error } = useAuth();

  const [email, setEmail] = React.useState('ridoy@studygo.com');
  const [password, setPassword] = React.useState('12345678');

  const handleLogin = async () => {
    if (!email || !password) return;
    const success = await login(email, password);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  return (
    <LinearGradient
      colors={['#ffe8d6', '#f3d9ff', '#ffffff']}
      locations={[0, 0.5, 1]}
      style={styles.screen}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>StudyGo</Text>

        <LinearGradient
          colors={['#c89aff', '#8a5cff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroGlow} />
          <Text style={styles.heroBadge}>SG</Text>
          <Text style={styles.heroIcon}>S</Text>
        </LinearGradient>

        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>
          Sign in to continue your learning journey and pick up where you left off.
        </Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>@</Text>
            </View>
            <View style={styles.fieldBody}>
              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="you@studygo.com"
                placeholderTextColor="#b2abc2"
              />
            </View>
          </View>

          <View style={styles.field}>
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>*</Text>
            </View>
            <View style={styles.fieldBody}>
              <Text style={styles.fieldLabel}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder="********"
                placeholderTextColor="#b2abc2"
              />
            </View>
            <Text style={styles.eye}>o</Text>
          </View>

          <View style={styles.rowBetween}>
            <View style={styles.rememberRow}>
              <View style={styles.rememberBox}>
                <Text style={styles.rememberCheck}>v</Text>
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </View>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            style={({ pressed }) => [styles.authBtn, pressed && styles.authBtnPressed]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <View style={styles.btnCheck}>
              <Text style={styles.btnCheckText}>v</Text>
            </View>
            <Text style={styles.authBtnText}>{isLoading ? 'Signing in...' : 'Sign In'}</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialRow}>
            <Pressable style={styles.socialBtn}>
              <Text style={styles.socialText}>G Google</Text>
            </Pressable>
            <Pressable style={styles.socialBtn}>
              <Text style={styles.socialText}>Apple</Text>
            </Pressable>
          </View>

          <Text style={styles.footer}>
            Don't have an account?{' '}
            <Text style={styles.footerLink} onPress={() => router.push('/(auth)/register')}>
              Sign Up
            </Text>
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 18,
  },
  brand: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#6b3df5',
    marginBottom: 14,
  },
  hero: {
    marginTop: 6,
    height: 150,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingRight: 18,
    paddingBottom: 14,
  },
  heroGlow: {
    position: 'absolute',
    top: -30,
    right: -14,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ffd6a5',
  },
  heroBadge: {
    position: 'absolute',
    top: 16,
    left: 18,
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    opacity: 0.85,
  },
  heroIcon: {
    fontSize: 56,
    color: '#ffffff',
    fontWeight: '800',
  },
  title: {
    textAlign: 'center',
    marginTop: 22,
    marginHorizontal: 24,
    fontSize: 30,
    fontWeight: '800',
    color: '#1f1b2e',
    letterSpacing: -0.5,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 4,
    marginHorizontal: 30,
    marginBottom: 18,
    fontSize: 11,
    color: '#6c6582',
    lineHeight: 16,
  },
  form: {
    paddingHorizontal: 0,
  },
  field: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece6f5',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: '#f3eeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6b3df5',
  },
  fieldBody: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: '#9991ad',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  input: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1f1b2e',
    paddingVertical: 1,
  },
  eye: {
    fontSize: 14,
    color: '#9991ad',
    fontWeight: '700',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingTop: 2,
    paddingBottom: 14,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rememberBox: {
    width: 13,
    height: 13,
    borderRadius: 4,
    backgroundColor: '#6b3df5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rememberCheck: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '700',
    lineHeight: 10,
  },
  rememberText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6c6582',
  },
  forgot: {
    color: '#6b3df5',
    fontWeight: '700',
    fontSize: 10,
  },
  authBtn: {
    width: '100%',
    backgroundColor: '#1f1b2e',
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  authBtnPressed: {
    backgroundColor: '#6b3df5',
    transform: [{ translateY: -2 }],
  },
  btnCheck: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#6b3df5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCheckText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 11,
  },
  authBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    marginBottom: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ece6f5',
  },
  dividerText: {
    fontSize: 10,
    color: '#9991ad',
    fontWeight: '600',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece6f5',
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1f1b2e',
  },
  footer: {
    textAlign: 'center',
    marginTop: 14,
    fontSize: 11,
    color: '#6c6582',
  },
  footerLink: {
    color: '#6b3df5',
    fontWeight: '700',
  },
  error: {
    color: '#ff4d4f',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
  },
});
