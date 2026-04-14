import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';

type CardProps = React.PropsWithChildren<{ style?: ViewStyle | ViewStyle[] }>;

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Badge({ label, style, textStyle }: { label: string; style?: ViewStyle | ViewStyle[]; textStyle?: object; }) {
  return <View style={[styles.badge, style]}><Text style={[styles.badgeText, textStyle]}>{label}</Text></View>;
}

export function PrimaryButton({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean; }) {
  return <Pressable onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.primaryButton, disabled && styles.disabledButton, pressed && !disabled && styles.pressed]}><Text style={styles.primaryButtonText}>{title}</Text></Pressable>;
}

export function SecondaryButton({ title, onPress }: { title: string; onPress: () => void; }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}><Text style={styles.secondaryButtonText}>{title}</Text></Pressable>;
}

export function ProgressBar({ value, trackColor, fillColor }: { value: number; trackColor?: string; fillColor?: string }) {
  return <View style={[styles.progressTrack, trackColor ? { backgroundColor: trackColor } : null]}><View style={[styles.progressFill, fillColor ? { backgroundColor: fillColor } : null, { width: `${Math.max(0, Math.min(100, value))}%` }]} /></View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, backgroundColor: '#DBEAFE' },
  badgeText: { color: '#1D4ED8', fontSize: 12, fontWeight: '600' },
  primaryButton: { backgroundColor: colors.primary, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingVertical: 14 },
  primaryButtonText: { color: colors.white, fontSize: 16, fontWeight: '700' },
  secondaryButton: { backgroundColor: colors.white, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text, fontSize: 16, fontWeight: '700' },
  disabledButton: { opacity: 0.5 },
  pressed: { opacity: 0.85 },
  progressTrack: { height: 8, backgroundColor: '#E5E7EB', borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 999 },
});
