/**
 * ChatScreen — Mobile v2.
 *
 * Threaded AI chat with TTS toggle + module hint pills.
 * Wires to /api/ai/route in production (currently mock for offline dev).
 */
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';
import Constants from 'expo-constants';
import { COLORS, MODULES } from '../lib/theme';

const API_BASE = (Constants.expoConfig?.extra as any)?.apiBase || 'http://localhost:5000';

interface Msg { role: 'user' | 'ai'; text: string; ts: number; }

export default function ChatScreen() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput]       = useState('');
  const [busy, setBusy]         = useState(false);
  const [voiceOn, setVoiceOn]   = useState(true);
  const scrollRef = useRef<ScrollView>(null);

  async function send(t = input) {
    const text = t.trim();
    if (!text || busy) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setMessages((p) => [...p, { role: 'user', text, ts: Date.now() }]);
    setInput('');
    setBusy(true);
    try {
      // Production: POST /api/ai/route { query: text, mode: 'assistant' } with auth token.
      // const r = await fetch(`${API_BASE}/api/ai/route`, { method: 'POST', body: JSON.stringify({ query: text }) });
      await new Promise((res) => setTimeout(res, 500));
      const reply = `Aapne pucha: "${text}" — ye demo response hai. Production me /api/ai/route hit karega.`;
      setMessages((p) => [...p, { role: 'ai', text: reply, ts: Date.now() }]);
      if (voiceOn) Speech.speak(reply, { language: 'en-US', rate: 1.05 });
    } catch {
      setMessages((p) => [...p, { role: 'ai', text: 'Network error · try again', ts: Date.now() }]);
    } finally {
      setBusy(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: COLORS.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title}>EHB Dev AI · Chat</Text>
          <Text style={styles.subtitle}>Assistant mode · L0 free</Text>
        </View>
        <TouchableOpacity
          onPress={() => { Haptics.selectionAsync(); setVoiceOn((v) => !v); if (voiceOn) Speech.stop(); }}
          style={[styles.voiceBtn, { backgroundColor: voiceOn ? COLORS.green : 'rgba(255,255,255,0.1)' }]}
        >
          <Text style={{ fontSize: 14 }}>{voiceOn ? '🔊' : '🔇'}</Text>
        </TouchableOpacity>
      </View>

      {/* Module hint pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12, gap: 6, paddingVertical: 6 }}>
        {MODULES.map((m) => (
          <TouchableOpacity
            key={m.code}
            onPress={() => { Haptics.selectionAsync(); setInput(`${m.label} ke baray me madad chahiye`); }}
            style={[styles.modulePill, { borderColor: m.color, backgroundColor: `${m.color}22` }]}
          >
            <Text style={[styles.modulePillCode, { color: m.color }]}>{m.code}</Text>
            <Text style={styles.modulePillLabel}>{m.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Messages */}
      <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={{ padding: 12, gap: 8 }}>
        {messages.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>💬</Text>
            <Text style={styles.emptyTitle}>Ask EHB Dev AI</Text>
            <Text style={styles.emptyDesc}>Health · Legal · Education · Career · Business · Franchise</Text>
          </View>
        ) : (
          messages.map((m, i) => (
            <View
              key={i}
              style={[
                styles.bubble,
                m.role === 'user'
                  ? { alignSelf: 'flex-end', backgroundColor: COLORS.gold }
                  : { alignSelf: 'flex-start', backgroundColor: COLORS.card, borderColor: COLORS.border, borderWidth: 1 },
              ]}
            >
              <Text style={{ color: m.role === 'user' ? COLORS.goldText : COLORS.text, fontSize: 13, lineHeight: 19 }}>
                {m.text}
              </Text>
            </View>
          ))
        )}
        {busy ? (
          <View style={[styles.bubble, { alignSelf: 'flex-start', backgroundColor: COLORS.card }]}>
            <ActivityIndicator size="small" color={COLORS.gold} />
          </View>
        ) : null}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask anything…"
          placeholderTextColor={COLORS.muted}
          style={styles.input}
          onSubmitEditing={() => send()}
          returnKeyType="send"
        />
        <TouchableOpacity onPress={() => send()} disabled={busy || !input.trim()} style={[styles.sendBtn, { opacity: busy || !input.trim() ? 0.5 : 1 }]}>
          <Text style={{ color: COLORS.goldText, fontWeight: '700' }}>Send →</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  topBar:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  title:           { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  subtitle:        { color: COLORS.muted, fontSize: 10, marginTop: 1 },
  voiceBtn:        { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  modulePill:      { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 99, borderWidth: 1 },
  modulePillCode:  { fontSize: 10, fontWeight: '700' },
  modulePillLabel: { fontSize: 11, color: '#fff' },
  emptyState:      { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 24 },
  emptyIcon:       { fontSize: 40, marginBottom: 8 },
  emptyTitle:      { fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 4 },
  emptyDesc:       { fontSize: 12, color: COLORS.muted, textAlign: 'center', lineHeight: 17 },
  bubble:          { maxWidth: '85%', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  inputRow:        { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderTopWidth: 1, borderTopColor: COLORS.border },
  input:           { flex: 1, backgroundColor: COLORS.card, color: COLORS.text, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, borderWidth: 1, borderColor: COLORS.border },
  sendBtn:         { backgroundColor: COLORS.gold, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
});
