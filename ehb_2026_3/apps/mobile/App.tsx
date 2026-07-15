/**
 * EHB Dev AI — Mobile v2 (Expo)
 *
 * v2 split: Home / Chat / Modules / Profile screens with bottom tab nav.
 * Single-source theme in lib/theme.ts.
 *
 * v1 single-file App lives in git history if needed.
 */
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS, TABS, TabKey } from './lib/theme';
import HomeScreen    from './screens/HomeScreen';
import ChatScreen    from './screens/ChatScreen';
import ModulesScreen from './screens/ModulesScreen';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');

  const switchTo = (t: TabKey) => {
    Haptics.selectionAsync();
    setTab(t);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={{ flex: 1 }}>
        {tab === 'home'    ? <HomeScreen    onNavigate={switchTo} /> : null}
        {tab === 'chat'    ? <ChatScreen /> : null}
        {tab === 'modules' ? <ModulesScreen onNavigate={switchTo} /> : null}
        {tab === 'profile' ? <ProfileScreen /> : null}
      </View>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <TouchableOpacity
              key={t.key}
              onPress={() => switchTo(t.key)}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabIcon, active ? styles.tabIconActive : null]}>{t.icon}</Text>
              <Text style={[styles.tabLabel, active ? styles.tabLabelActive : null]}>{t.label}</Text>
              {active ? <View style={styles.activeDot} /> : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: COLORS.bg },
  tabBar:         { flexDirection: 'row', borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: COLORS.bg, paddingVertical: 6 },
  tab:            { flex: 1, alignItems: 'center', paddingVertical: 6 },
  tabIcon:        { fontSize: 18, opacity: 0.55 },
  tabIconActive:  { opacity: 1 },
  tabLabel:       { fontSize: 10, color: COLORS.muted, marginTop: 3, fontWeight: '600' },
  tabLabelActive: { color: COLORS.gold },
  activeDot:      { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.gold, marginTop: 3 },
});
