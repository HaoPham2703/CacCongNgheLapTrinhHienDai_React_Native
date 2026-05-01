import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

const tabs = ['All', 'To Do', 'In Progress', 'Due'];

const stats = [
  { title: 'Tasks Today', value: '10 Tasks', bg: '#ffd9c2', icon: 'T' },
  { title: 'In Progress', value: '8 Tasks', bg: '#cfe2ff', icon: 'P' },
  { title: 'Completed', value: '23 Tasks', bg: '#cdeccd', icon: 'D' },
  { title: 'Upcoming', value: '5 Tasks', bg: '#ffeaa3', icon: 'U' },
];

export default function DashboardScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [hoveredStat, setHoveredStat] = useState<string | null>(null);
  const [hoveredMini, setHoveredMini] = useState<string | null>(null);
  const [hoveredTopIcon, setHoveredTopIcon] = useState<string | null>(null);

  const transitionStyle = useMemo(
    () =>
      ({
        transitionDuration: '180ms',
        transitionTimingFunction: 'ease',
        transitionProperty: 'all',
      }) as any,
    []
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.userRow}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.userName}>Ridoy</Text>
            <Text style={styles.userRole}>Beginner</Text>
          </View>
        </View>
        <View style={styles.topIcons}>
          <Pressable
            onHoverIn={() => setHoveredTopIcon('notify')}
            onHoverOut={() => setHoveredTopIcon(null)}
            style={[
              styles.iconCircle,
              transitionStyle,
              hoveredTopIcon === 'notify' && styles.iconCircleHover,
            ]}
          >
            <Text style={styles.iconText}>N</Text>
          </Pressable>
          <Pressable
            onHoverIn={() => setHoveredTopIcon('message')}
            onHoverOut={() => setHoveredTopIcon(null)}
            style={[
              styles.iconCircle,
              transitionStyle,
              hoveredTopIcon === 'message' && styles.iconCircleHover,
            ]}
          >
            <Text style={styles.iconText}>M</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.greeting}>Hi, Ready to Learn?</Text>
      <Text style={styles.greetingSub}>Continue streak and progress learning.</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            onHoverIn={() => setHoveredTab(tab)}
            onHoverOut={() => setHoveredTab(null)}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabChip,
              transitionStyle,
              activeTab === tab && styles.tabChipActive,
              activeTab !== tab && hoveredTab === tab && styles.tabChipHover,
            ]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.statsGrid}>
        {stats.map((item) => (
          <Pressable
            key={item.title}
            onHoverIn={() => setHoveredStat(item.title)}
            onHoverOut={() => setHoveredStat(null)}
            style={[
              styles.statCard,
              transitionStyle,
              { backgroundColor: item.bg },
              hoveredStat === item.title && styles.statCardHover,
            ]}
          >
            <View style={styles.statIcon}>
              <Text style={styles.statIconText}>{item.icon}</Text>
            </View>
            <View>
              <Text style={styles.statTitle}>{item.title}</Text>
              <Text style={styles.statValue}>{item.value}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Complet Task</Text>
        <Text style={styles.sectionLink}>See All</Text>
      </View>

      <View style={styles.completeGrid}>
        <Pressable
          onHoverIn={() => setHoveredMini('tasks')}
          onHoverOut={() => setHoveredMini(null)}
          style={[
            styles.miniCard,
            transitionStyle,
            hoveredMini === 'tasks' && styles.miniCardHover,
          ]}
        >
          <Text style={styles.miniHead}>Tasks</Text>
          <Text style={styles.miniItem}>- English</Text>
          <Text style={styles.miniItem}>- Chemistry</Text>
          <Text style={styles.miniItem}>- Physics</Text>
        </Pressable>

        <Pressable
          onHoverIn={() => setHoveredMini('notes')}
          onHoverOut={() => setHoveredMini(null)}
          style={[
            styles.miniCard,
            transitionStyle,
            hoveredMini === 'notes' && styles.miniCardHover,
          ]}
        >
          <Text style={styles.miniHead}>Notes</Text>
          <View style={styles.pillOrange}>
            <Text style={styles.pillOrangeText}>Math</Text>
          </View>
          <View style={styles.pillBlue}>
            <Text style={styles.pillBlueText}>Bangla</Text>
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 120,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#ff9f7b',
  },
  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1f1b2e',
  },
  userRole: {
    fontSize: 9,
    fontWeight: '500',
    color: '#6b3df5',
  },
  topIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0ebff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleHover: {
    backgroundColor: '#e0d4ff',
    transform: [{ translateY: -1 }],
  },
  iconText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b3df5',
  },
  greeting: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: '#1f1b2e',
  },
  greetingSub: {
    marginTop: 4,
    fontSize: 10,
    color: '#6b6580',
  },
  tabsRow: {
    gap: 8,
    marginTop: 14,
    marginBottom: 12,
  },
  tabChip: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: '#f4f1fb',
  },
  tabChipActive: {
    backgroundColor: '#6b3df5',
  },
  tabChipHover: {
    backgroundColor: '#e7dfff',
  },
  tabText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6b6580',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    width: '48%',
    borderRadius: 18,
    padding: 14,
    minHeight: 92,
    justifyContent: 'space-between',
  },
  statCardHover: {
    transform: [{ translateY: -3 }],
  },
  statIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statIconText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5d4a3e',
  },
  statTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#5d4a3e',
  },
  statValue: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '800',
    color: '#2a1f17',
  },
  sectionRow: {
    marginTop: 18,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1f1b2e',
  },
  sectionLink: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6b3df5',
  },
  completeGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  miniCard: {
    width: '48%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ece7f7',
    backgroundColor: '#ffffff',
    padding: 10,
  },
  miniCardHover: {
    transform: [{ translateY: -2 }],
    borderColor: '#dccdf7',
    backgroundColor: '#faf7ff',
  },
  miniHead: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1f1b2e',
    marginBottom: 8,
  },
  miniItem: {
    fontSize: 9,
    color: '#4d4660',
    marginBottom: 5,
  },
  pillOrange: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffd9c2',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 4,
  },
  pillOrangeText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#c14a1c',
  },
  pillBlue: {
    alignSelf: 'flex-start',
    backgroundColor: '#cfe2ff',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  pillBlueText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#2a52b3',
  },
});
