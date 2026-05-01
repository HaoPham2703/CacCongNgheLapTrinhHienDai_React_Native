import React, { useEffect, useMemo, useState } from 'react';
import { Tabs, usePathname, useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../src/features/auth/hooks/useAuth';

function CustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const [hovered, setHovered] = useState<string | null>(null);
  const [fabHovered, setFabHovered] = useState(false);

  const transitionStyle = useMemo(
    () =>
      ({
        transitionDuration: '180ms',
        transitionTimingFunction: 'ease',
        transitionProperty: 'all',
      }) as any,
    []
  );

  const current = pathname?.split('/').pop() || 'index';

  return (
    <View
      style={[
        styles.customBottomNav,
        { paddingBottom: Math.max(18, insets.bottom + 8) },
      ]}
    >
      <Pressable
        onHoverIn={() => setHovered('index')}
        onHoverOut={() => setHovered(null)}
        style={[styles.navIconWrap, transitionStyle]}
        onPress={() => router.push('/(tabs)')}
      >
        <Text
          style={[
            styles.navIconText,
            current === 'index' && styles.navIconActive,
            hovered === 'index' && styles.navIconHover,
          ]}
        >
          H
        </Text>
      </Pressable>

      <Pressable
        onHoverIn={() => setHovered('tasks')}
        onHoverOut={() => setHovered(null)}
        style={[styles.navIconWrap, transitionStyle]}
        onPress={() => router.push('/(tabs)/tasks')}
      >
        <Text
          style={[
            styles.navIconText,
            current === 'tasks' && styles.navIconActive,
            hovered === 'tasks' && styles.navIconHover,
          ]}
        >
          T
        </Text>
      </Pressable>

      <Pressable
        onHoverIn={() => setFabHovered(true)}
        onHoverOut={() => setFabHovered(false)}
        style={[styles.fab, transitionStyle, fabHovered && styles.fabHover]}
        onPress={() => router.push('/(tabs)/create')}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <Pressable
        onHoverIn={() => setHovered('notes')}
        onHoverOut={() => setHovered(null)}
        style={[styles.navIconWrap, transitionStyle]}
        onPress={() => router.push('/(tabs)/notes')}
      >
        <Text
          style={[
            styles.navIconText,
            current === 'notes' && styles.navIconActive,
            hovered === 'notes' && styles.navIconHover,
          ]}
        >
          N
        </Text>
      </Pressable>

      <Pressable
        onHoverIn={() => setHovered('profile')}
        onHoverOut={() => setHovered(null)}
        style={[styles.navIconWrap, transitionStyle]}
        onPress={() => router.push('/(tabs)/profile')}
      >
        <Text
          style={[
            styles.navIconText,
            current === 'profile' && styles.navIconActive,
            hovered === 'profile' && styles.navIconHover,
          ]}
        >
          P
        </Text>
      </Pressable>
    </View>
  );
}

export default function TabsLayout() {
  const router = useRouter();
  const { isAuthenticated, isInitialized } = useAuth();

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace('/(auth)/login');
    }
  }, [isInitialized, isAuthenticated, router]);

  if (!isInitialized || !isAuthenticated) {
    return null;
  }

  return (
    <Tabs
      tabBar={() => <CustomTabBar />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tasks' }} />
      <Tabs.Screen name="create" options={{ title: 'Create' }} />
      <Tabs.Screen name="notes" options={{ title: 'Notes' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  customBottomNav: {
    paddingTop: 14,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0ebff',
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  navIconWrap: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIconText: {
    color: '#b9b1c8',
    fontSize: 14,
    fontWeight: '700',
  },
  navIconActive: {
    color: '#6b3df5',
  },
  navIconHover: {
    color: '#6b3df5',
  },
  fab: {
    position: 'absolute',
    top: -22,
    left: '50%',
    marginLeft: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6b3df5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6b3df5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 8,
  },
  fabHover: {
    transform: [{ scale: 1.08 }],
  },
  fabText: {
    color: '#ffffff',
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '300',
  },
});
