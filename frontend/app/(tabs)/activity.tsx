import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, Redirect } from 'expo-router';
import { Card } from '@/components/UI';
import { colors } from '@/constants/theme';
import { getTrainingPlan, getUserProfile } from '@/lib/store';

export default function ActivityScreen() {
  const profile = getUserProfile();
  if (!profile) return <Redirect href="/onboarding" />;

  const workouts = getTrainingPlan();
  const completedWorkouts = workouts.filter((workout) => workout.done);
  const totalMinutes = completedWorkouts.reduce((acc, workout) => acc + (parseInt(workout.duration, 10) || 0), 0);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activities</Text>
        <Text style={styles.headerSubtitle}>Your completed workouts</Text>
      </View>

      <View style={styles.stack}>
        <Card>
          <View style={styles.statsRow}>
            <View style={styles.statItem}><Text style={styles.statValue}>{completedWorkouts.length}</Text><Text style={styles.statLabel}>Completed</Text></View>
            <View style={styles.statItem}><Text style={styles.statValue}>{totalMinutes}</Text><Text style={styles.statLabel}>Minutes</Text></View>
            <View style={styles.statItem}><Text style={styles.statValue}>{completedWorkouts.length ? 'On' : 'Off'}</Text><Text style={styles.statLabel}>Momentum</Text></View>
          </View>
        </Card>

        <View>
          <Text style={styles.sectionTitle}>Completed Workouts</Text>
          {completedWorkouts.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Ionicons name="checkmark-circle-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No completed workouts yet</Text>
              <Text style={styles.emptyText}>Completed sessions will appear here.</Text>
            </Card>
          ) : (
            <View style={styles.list}>
              {completedWorkouts.map((workout) => (
                <Link key={workout.id} href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
                  <Pressable>
                    <Card style={styles.workoutCard}>
                      <View style={styles.workoutTop}>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.workoutTitle}>{workout.title}</Text>
                          <Text style={styles.workoutMeta}>{new Date(workout.date).toLocaleDateString()} • {workout.duration}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={colors.text} />
                      </View>
                    </Card>
                  </Pressable>
                </Link>
              ))}
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: 24 },
  header: { backgroundColor: '#000000', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 24 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.white },
  headerSubtitle: { color: '#9CA3AF', fontSize: 14, marginTop: 4 },
  stack: { paddingHorizontal: 16, paddingTop: 16, gap: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 12, color: colors.mutedText, marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 10 },
  emptyCard: { alignItems: 'center', gap: 8, paddingVertical: 24 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 14, color: colors.mutedText },
  list: { gap: 10 },
  workoutCard: { paddingVertical: 14 },
  workoutTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  workoutTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  workoutMeta: { marginTop: 4, color: colors.mutedText, fontSize: 13 },
});