/**
 * HomeScreen — Mobile v2.
 *
 * Dashboard hero + greeting + quota status + module quick-launch.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS, MODULES, TabKey } from '../lib/theme';

interface Props { onNavigate: (tab: TabKey) => void; userName?: string; aiLevel?: string; }

export default function HomeScreen({ onNavigate, userName = 'Founder', aiLevel = 'L0' }: Props) {
  const go = (t: TabKey) => { Haptics.selectionAsync(); onNavigate(t); };

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* Hero */}
      <LinearGradient
        colors={['#0C2E5C', '#3B2F8A', '#7A1F50']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.greet}>Assalam-o-Alaikum,</Text>
        <Text style={styles.name}>{userName}</Text>
        <View style={styles.heroRow}>
          <View style={styles.tierChip}>
            <Text style={styles.tierChipText}>AI Tier · {aiLevel}</Text>
          </View>
          <TouchableOpacity onPress={() => go('chat')} style={styles.heroCta}>
            <Text style={styles.heroCtaText}>Ask EHB Dev AI →</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Quota strip */}
      <View style={styles.statsRow}>
        <Stat label="Today" value="0 / 3" tint={COLORS.gold} />
        <Stat label="Memory" value="24h" tint={COLORS.purple} />
        <Stat label="STL" value="L1" tint={COLORS.green} />
      </View>

      {/* Modules grid */}
      <Text style={styles.sectionTitle}>Modules</Text>
      <View style={styles.grid}>
        {MODULES.map((m) => (
          <TouchableOpacity
            key={m.code}
            style={[styles.gridCard, { borderColor: `${m.color}55` }]}
            onPress={() => go('chat')}
            activeOpacity={0.7}
          >
            <Text style={styles.gridIcon}>{m.icon}</Text>
            <Text style={[styles.gridCode, { color: m.color }]}>{m.code}</Text>
            <Text style={styles.gridLabel}>{m.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer hint */}
      <Text style={styles.footHint}>L0 free · 3 calls/day · upgrade for Agent + Robot modes</Text>
    </ScrollView>
  );
}

function Stat({ label, value, tint }: { label: string; value: string; tint: string }) {
  return (
    <View style={[styles.stat, { borderColor: `${tint}33` }]}>
      <Text style={[styles.statValue, { color: tint }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root:        { flex: 1, backgroundColor: COLORS.bg },
  hero:        { padding: 18, paddingTop: 22, borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  greet:       { color: COLORS.textDim, fontSize: 12 },
  name:        { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 2 },
  heroRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  tierChip:    { backgroundColor: 'rgba(240,185,11,0.14)', borderColor: 'rgba(240,185,11,0.45)', borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  tierChipText: { color: COLORS.gold, fontSize: 11, fontWeight: '600' },
  heroCta:     { backgroundColor: COLORS.gold, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  heroCtaText: { color: COLORS.goldText, fontSize: 12, fontWeight: '700' },

  statsRow:    { flexDirection: 'row', gap: 8, padding: 12, paddingTop: 16 },
  stat:        { flex: 1, backgroundColor: COLORS.card, borderRadius: 12, paddingVertical: 12, alignItems: 'center', borderWidth: 1 },
  statValue:   { fontSize: 16, fontWeight: '700' },
  statLabel:   { fontSize: 10, color: COLORS.muted, marginTop: 3, letterSpacing: 0.5 },

  sectionTitle: { color: COLORS.text, fontSize: 14, fontWeight: '600', paddingHorizontal: 14, marginTop: 8, marginBottom: 8 },
  grid:        { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8, gap: 8 },
  gridCard:    { width: '48%', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 4 },
  gridIcon:    { fontSize: 24 },
  gridCode:    { fontSize: 11, fontWeight: '700', marginTop: 6 },
  gridLabel:   { fontSize: 13, color: COLORS.text, fontWeight: '600', marginTop: 2 },

  footHint:    { color: COLORS.muted, fontSize: 11, textAlign: 'center', marginTop: 20, paddingHorizontal: 24 },
});
