/**
 * ProfileScreen — Mobile v2.
 *
 * Account · STL breakdown · settings · logout.
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../lib/theme';

export default function ProfileScreen() {
  const [biometric, setBiometric] = useState(true);
  const [push, setPush]           = useState(true);
  const [offline, setOffline]     = useState(false);

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ padding: 14, paddingBottom: 32 }}>
      {/* Profile header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 28 }}>👤</Text>
        </View>
        <Text style={styles.name}>Founder</Text>
        <Text style={styles.email}>ehb.rafi.mr@gmail.com</Text>
        <View style={styles.tierRow}>
          <Text style={styles.tierChip}>AI · L0 Free</Text>
          <Text style={styles.tierChip}>STL · L1</Text>
        </View>
      </View>

      {/* STL breakdown */}
      <Text style={styles.sectionTitle}>STL Breakdown</Text>
      <View style={styles.card}>
        <StlRow label="PSS" level="L1" tint={COLORS.gold} />
        <StlRow label="CRB" level="L1" tint={COLORS.purple} />
        <StlRow label="DMO" level="L1" tint={COLORS.green} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Final EHB STL</Text>
          <Text style={styles.totalValue}>L1</Text>
        </View>
      </View>

      {/* Settings */}
      <Text style={styles.sectionTitle}>Settings</Text>
      <View style={styles.card}>
        <ToggleRow label="Biometric login" value={biometric} onChange={setBiometric} />
        <ToggleRow label="Push notifications" value={push} onChange={setPush} />
        <ToggleRow label="Offline KB cache" value={offline} onChange={setOffline} />
      </View>

      {/* Actions */}
      <TouchableOpacity style={styles.actionBtn} onPress={() => Haptics.selectionAsync()}>
        <Text style={styles.actionText}>Manage subscription</Text>
        <Text style={styles.actionArrow}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={() => Haptics.selectionAsync()}>
        <Text style={styles.actionText}>Privacy & data</Text>
        <Text style={styles.actionArrow}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={() => Haptics.selectionAsync()}>
        <Text style={styles.actionText}>Help & support</Text>
        <Text style={styles.actionArrow}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.actionBtn, { borderColor: 'rgba(240,149,149,0.4)' }]}
        onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); }}
      >
        <Text style={[styles.actionText, { color: COLORS.red }]}>Sign out</Text>
        <Text style={[styles.actionArrow, { color: COLORS.red }]}>›</Text>
      </TouchableOpacity>

      <Text style={styles.foot}>EHB Dev AI v2.0 · build {new Date().getFullYear()}</Text>
    </ScrollView>
  );
}

function StlRow({ label, level, tint }: { label: string; level: string; tint: string }) {
  return (
    <View style={styles.stlRow}>
      <View style={[styles.stlDot, { backgroundColor: tint }]} />
      <Text style={styles.stlLabel}>{label}</Text>
      <Text style={[styles.stlLevel, { color: tint }]}>{level}</Text>
    </View>
  );
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={(v) => { Haptics.selectionAsync(); onChange(v); }}
        trackColor={{ false: '#3a3f55', true: COLORS.gold }}
        thumbColor={value ? '#fff' : '#888'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root:         { flex: 1, backgroundColor: COLORS.bg },
  header:       { alignItems: 'center', paddingVertical: 24, marginBottom: 8 },
  avatar:       { width: 72, height: 72, borderRadius: 36, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  name:         { color: COLORS.text, fontSize: 16, fontWeight: '700', marginTop: 10 },
  email:        { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  tierRow:      { flexDirection: 'row', gap: 8, marginTop: 10 },
  tierChip:     { backgroundColor: COLORS.card, color: COLORS.text, fontSize: 10, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99, borderWidth: 1, borderColor: COLORS.border, fontWeight: '600' },

  sectionTitle: { color: COLORS.text, fontSize: 13, fontWeight: '700', marginTop: 16, marginBottom: 8, letterSpacing: 0.5 },

  card:         { backgroundColor: COLORS.card, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: COLORS.border },
  stlRow:       { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  stlDot:       { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  stlLabel:     { color: COLORS.text, fontSize: 13, flex: 1 },
  stlLevel:     { fontSize: 13, fontWeight: '700' },
  totalRow:     { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 10, marginTop: 6 },
  totalLabel:   { color: COLORS.textDim, fontSize: 12, flex: 1 },
  totalValue:   { color: COLORS.gold, fontSize: 14, fontWeight: '700' },

  toggleRow:    { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  toggleLabel:  { color: COLORS.text, fontSize: 13, flex: 1 },

  actionBtn:    { backgroundColor: COLORS.card, borderRadius: 12, padding: 14, marginTop: 8, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center' },
  actionText:   { color: COLORS.text, fontSize: 13, flex: 1 },
  actionArrow:  { color: COLORS.muted, fontSize: 18 },

  foot:         { color: COLORS.muted, fontSize: 10, textAlign: 'center', marginTop: 24 },
});
