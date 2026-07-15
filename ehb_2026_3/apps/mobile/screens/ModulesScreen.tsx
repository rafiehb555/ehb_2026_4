/**
 * ModulesScreen — Mobile v2.
 *
 * 6-module catalog with risk + STL gate + LLM info.
 * Tapping a module deep-links into Chat with module hint pre-filled.
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS, TabKey } from '../lib/theme';

interface ModuleInfo {
  code: string; label: string; color: string; icon: string;
  risk: 'high' | 'medium' | 'low';
  minStl: string; llm: string; desc: string;
}

const MODULE_FULL: ModuleInfo[] = [
  { code: 'WMS', label: 'Health & Diagnosis',  color: '#A32D2D', icon: '🩺', risk: 'high',   minStl: 'L5', llm: 'GPT-4',       desc: 'Symptom triage · medication safety · WHO-verified' },
  { code: 'OLS', label: 'Legal & Lawyer',      color: '#534AB7', icon: '⚖️', risk: 'high',   minStl: 'L5', llm: 'GPT-4',       desc: 'Pakistan + UAE + KSA jurisdictions · case help' },
  { code: 'HPS', label: 'Education & Tutor',   color: '#1D9E75', icon: '📚', risk: 'low',    minStl: 'L1', llm: 'GPT-4o-mini', desc: 'Curriculum-mapped · all boards · ELI5 + crash course' },
  { code: 'JPS', label: 'Career & Resume',     color: '#185FA5', icon: '💼', risk: 'low',    minStl: 'L1', llm: 'GPT-4o-mini', desc: 'ATS-tuned resume · interview prep · job match' },
  { code: 'GSM', label: 'Business & Sales',    color: '#F0B90B', icon: '📈', risk: 'low',    minStl: 'L1', llm: 'GPT-4o-mini', desc: 'SME playbook · pricing · sales scripts' },
  { code: 'FRX', label: 'Franchise & ROI',     color: '#C44D8B', icon: '🏪', risk: 'medium', minStl: 'L3', llm: 'GPT-4o-mini', desc: '5-tier model · ROI calculator · region-aware' },
];

const RISK_COLOR = { high: COLORS.red, medium: COLORS.amber, low: COLORS.green } as const;

interface Props { onNavigate: (tab: TabKey) => void; }

export default function ModulesScreen({ onNavigate }: Props) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={{ padding: 14, paddingBottom: 32 }}>
      <Text style={styles.title}>6 Modules</Text>
      <Text style={styles.subtitle}>Each module is a pure function. STL + AI tier gates apply.</Text>

      {MODULE_FULL.map((m) => (
        <TouchableOpacity
          key={m.code}
          activeOpacity={0.7}
          onPress={() => { Haptics.selectionAsync(); onNavigate('chat'); }}
          style={[styles.card, { borderColor: `${m.color}55` }]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{m.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardCode, { color: m.color }]}>{m.code}</Text>
              <Text style={styles.cardLabel}>{m.label}</Text>
            </View>
            <View style={[styles.riskChip, { backgroundColor: `${RISK_COLOR[m.risk]}22`, borderColor: `${RISK_COLOR[m.risk]}55` }]}>
              <Text style={[styles.riskChipText, { color: RISK_COLOR[m.risk] }]}>{m.risk.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.cardDesc}>{m.desc}</Text>
          <View style={styles.cardFooter}>
            <Text style={styles.metaChip}>STL ≥ {m.minStl}</Text>
            <Text style={styles.metaChip}>{m.llm}</Text>
            <Text style={styles.cta}>Try →</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root:        { flex: 1, backgroundColor: COLORS.bg },
  title:       { color: COLORS.text, fontSize: 18, fontWeight: '700' },
  subtitle:    { color: COLORS.muted, fontSize: 11, marginTop: 4, marginBottom: 16 },
  card:        { backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  cardHeader:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardIcon:    { fontSize: 24 },
  cardCode:    { fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  cardLabel:   { fontSize: 14, color: COLORS.text, fontWeight: '600' },
  cardDesc:    { color: COLORS.textDim, fontSize: 12, lineHeight: 17, marginTop: 8 },
  cardFooter:  { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  riskChip:    { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, borderWidth: 1 },
  riskChipText:{ fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  metaChip:    { backgroundColor: COLORS.cardSoft, color: COLORS.muted, fontSize: 10, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, fontWeight: '600' },
  cta:         { marginLeft: 'auto', color: COLORS.gold, fontSize: 12, fontWeight: '700' },
});
