import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Card } from '@/components/UI';
import { colors } from '@/constants/theme';
import { getUserProfile, resetAppData } from '@/lib/store';

function calculateAge(dateOfBirth?: string) {
  if (!dateOfBirth) return 'N/A';
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) return 'N/A';
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
  return String(age);
}

function prettify(value?: string) {
  if (!value) return 'N/A';
  return value.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function SettingRow({ label }: { label: string }) {
  return (
    <Pressable style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.mutedText} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const profile = getUserProfile();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSubtitle}>Manage your account</Text>
      </View>

      <View style={styles.stack}>
        <Card>
          <View style={styles.userRow}>
            <View style={styles.avatar}><Ionicons name="person" size={32} color={colors.white} /></View>
            <View>
              <Text style={styles.name}>{profile?.name ?? 'Guest'}</Text>
              <Text style={styles.age}>{calculateAge(profile?.dateOfBirth)} years old</Text>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={{ gap: 16 }}>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}><Ionicons name="trending-up-outline" size={18} color={colors.text} /></View>
              <View><Text style={styles.infoLabel}>Fitness Level</Text><Text style={styles.infoValue}>{prettify(profile?.fitnessLevel)}</Text></View>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}><Ionicons name="flag-outline" size={18} color={colors.text} /></View>
              <View><Text style={styles.infoLabel}>Goal</Text><Text style={styles.infoValue}>{prettify(profile?.goal)}</Text></View>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}><Ionicons name="calendar-outline" size={18} color={colors.text} /></View>
              <View><Text style={styles.infoLabel}>Member Since</Text><Text style={styles.infoValue}>April 2026</Text></View>
            </View>
          </View>
        </Card>

        <Card>
          <Text style={styles.settingsTitle}>Settings</Text>
          <View style={{ marginTop: 8 }}>
            <SettingRow label="Edit Profile" />
            <SettingRow label="Notification Preferences" />
            <SettingRow label="Privacy & Security" />
          </View>
        </Card>

        <Pressable onPress={() => { resetAppData(); router.replace('/onboarding'); }} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={18} color="#DC2626" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: 24 },
  header: { backgroundColor: '#000000', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 44 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.white },
  headerSubtitle: { color: '#9CA3AF', fontSize: 14, marginTop: 4 },
  stack: { paddingHorizontal: 16, marginTop: -24, gap: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 4 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 22, fontWeight: '800', color: colors.text },
  age: { fontSize: 14, color: colors.mutedText, marginTop: 2 },
  separator: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  infoLabel: { fontSize: 12, color: colors.mutedText },
  infoValue: { fontSize: 15, fontWeight: '600', color: colors.text, marginTop: 2 },
  settingsTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  settingLabel: { fontSize: 15, color: '#374151' },
  logoutButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 14, paddingVertical: 14 },
  logoutText: { color: '#DC2626', fontSize: 16, fontWeight: '700' },
  version: { textAlign: 'center', fontSize: 12, color: '#9CA3AF' },
});
