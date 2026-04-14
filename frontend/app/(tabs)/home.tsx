import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, Redirect, router } from 'expo-router';
import { Badge, Card, ProgressBar, PrimaryButton } from '@/components/UI';
import { colors } from '@/constants/theme';
import { daysUntil, isSameDate } from '@/lib/date';
import { getTrainingPlan, getUserProfile } from '@/lib/store';

function formatEventType(type: string) {
  return ({ marathon: 'Marathon', 'half-marathon': 'Half Marathon', hyrox: 'HYROX', ocr: 'OCR', '10k': '10K Run' } as Record<string, string>)[type] ?? type;
}

export default function HomeScreen() {
  const profile = getUserProfile();
  if (!profile) return <Redirect href="/onboarding" />;

  const workouts = getTrainingPlan(profile);
  const today = new Date();
  const todayWorkout = workouts.find((workout) => isSameDate(new Date(workout.date), today));
  const completedWorkouts = workouts.filter((workout) => workout.completed);
  const weekProgress = Math.min(5, completedWorkouts.length);
  const streak = completedWorkouts.length > 0 ? Math.min(7, completedWorkouts.length + 2) : 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hello, {profile.name}!</Text>
        <Text style={styles.headerSubtitle}>Let's crush today's workout</Text>
      </View>

      <View style={styles.stack}>
        {todayWorkout ? (
          <Card style={styles.todayCard}>
            <View style={styles.todayTop}>
              <Text style={styles.todayEyebrow}>Today's Workout</Text>
              <Text style={styles.todayTitle}>{todayWorkout.title}</Text>
            </View>
            <View style={styles.todayBody}>
              <View style={styles.todayMetaRow}>
                <Badge label={todayWorkout.type} style={styles.outlineBadge} textStyle={styles.outlineBadgeText} />
                <Text style={styles.metaDot}>•</Text>
                <Ionicons name="time-outline" size={14} color={colors.mutedText} />
                <Text style={styles.metaText}>{todayWorkout.duration}</Text>
                <View style={{ flex: 1 }} />
                <Badge label={todayWorkout.intensity} style={styles.darkBadge} textStyle={styles.darkBadgeText} />
              </View>
              <Text style={styles.bodyText}>{todayWorkout.description}</Text>
              <PrimaryButton title="Start Workout" onPress={() => router.push({ pathname: '/workout/[id]', params: { id: todayWorkout.id } })} />
            </View>
          </Card>
        ) : (
          <Card style={styles.restCard}>
            <Ionicons name="checkmark-circle-outline" size={48} color={colors.text} />
            <Text style={styles.restTitle}>Rest Day</Text>
            <Text style={styles.bodyText}>Recovery is just as important as training.</Text>
          </Card>
        )}

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Ionicons name="flame-outline" size={24} color={colors.text} />
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </Card>
          <Card style={styles.statCard}>
            <Ionicons name="trending-up-outline" size={24} color={colors.text} />
            <Text style={styles.statValue}>{weekProgress}/5</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </Card>
          <Card style={styles.statCard}>
            <Ionicons name="checkmark-done-outline" size={24} color={colors.text} />
            <Text style={styles.statValue}>{completedWorkouts.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </Card>
        </View>

        <Card style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>{formatEventType(profile.eventType)} training</Text>
          <Text style={styles.heroTitle}>{daysUntil(profile.eventDate)} days until race day</Text>
          <Text style={styles.bodyText}>Your plan is ready based on your goal, current level, and weekly availability.</Text>
        </Card>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <Link href="/(tabs)/calendar" asChild>
              <Pressable><Text style={styles.viewAll}>View All</Text></Pressable>
            </Link>
          </View>
          <Card>
            <View style={{ marginBottom: 12 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.progressLabel}>Week Progress</Text>
                <Text style={styles.progressValue}>{weekProgress}/5 workouts</Text>
              </View>
              <View style={{ marginTop: 8 }}>
                <ProgressBar value={(weekProgress / 5) * 100} trackColor="#E5E7EB" fillColor="#000000" />
              </View>
            </View>
            <View style={{ gap: 8 }}>
              {workouts.slice(0, 3).map((workout) => (
                <Link key={workout.id} href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
                  <Pressable style={styles.weekItem}>
                    <View style={styles.weekItemLeft}>
                      <View style={[styles.statusDot, { backgroundColor: workout.completed ? '#000000' : '#D1D5DB' }]} />
                      <View>
                        <Text style={styles.weekItemTitle}>{workout.title}</Text>
                        <Text style={styles.weekItemMeta}>{workout.type} • {workout.duration}</Text>
                      </View>
                    </View>
                    {workout.completed ? <Ionicons name="checkmark-circle" size={18} color={colors.text} /> : null}
                  </Pressable>
                </Link>
              ))}
            </View>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: 24 },
  header: { backgroundColor: '#000000', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 32 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.white, marginBottom: 4 },
  headerSubtitle: { color: '#9CA3AF', fontSize: 15 },
  stack: { paddingHorizontal: 16, marginTop: -16, gap: 16 },
  todayCard: { padding: 0, overflow: 'hidden' },
  todayTop: { backgroundColor: '#000000', padding: 16 },
  todayEyebrow: { color: '#9CA3AF', fontSize: 13, marginBottom: 4 },
  todayTitle: { color: colors.white, fontSize: 24, fontWeight: '800' },
  todayBody: { padding: 16, gap: 14 },
  todayMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  outlineBadge: { backgroundColor: colors.white, borderWidth: 1, borderColor: '#D1D5DB' },
  outlineBadgeText: { color: colors.text },
  darkBadge: { backgroundColor: '#111827' },
  darkBadgeText: { color: colors.white },
  metaDot: { color: '#9CA3AF' },
  metaText: { color: colors.mutedText, fontSize: 13 },
  bodyText: { color: colors.mutedText, fontSize: 14, lineHeight: 20 },
  restCard: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  restTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: 16, gap: 6 },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 12, color: colors.mutedText },
  heroCard: { gap: 8 },
  heroEyebrow: { fontSize: 13, color: colors.mutedText },
  heroTitle: { fontSize: 24, fontWeight: '800', color: colors.text },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  viewAll: { color: colors.text, fontWeight: '600' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressLabel: { fontSize: 14, color: colors.mutedText },
  progressValue: { fontSize: 14, fontWeight: '600', color: colors.text },
  weekItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  weekItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statusDot: { width: 8, height: 8, borderRadius: 999 },
  weekItemTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  weekItemMeta: { fontSize: 12, color: colors.mutedText, marginTop: 2 },
});
