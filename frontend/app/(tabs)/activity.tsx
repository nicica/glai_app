import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge } from '@/components/UI';
import { colors } from '@/constants/theme';
import { getTrainingPlan, getUserProfile } from '@/lib/store';

export default function ActivityScreen() {
  const profile = getUserProfile();
  const workouts = getTrainingPlan(profile);
  const completedWorkouts = workouts.filter((w) => w.completed);
  const totalMinutes = completedWorkouts.reduce((acc, w) => acc + (parseInt(w.duration, 10) || 0), 0);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activities</Text>
        <Text style={styles.headerSubtitle}>Your workout history</Text>
      </View>

      <View style={styles.stack}>
        <Card>
          <View style={styles.statsRow}>
            <View style={styles.statItem}><Text style={styles.statValue}>{completedWorkouts.length}</Text><Text style={styles.statLabel}>Workouts</Text></View>
            <View style={styles.statItem}><Text style={styles.statValue}>{Math.round(totalMinutes)}</Text><Text style={styles.statLabel}>Total Minutes</Text></View>
            <View style={styles.statItem}><Text style={styles.statValue}>{completedWorkouts.length ? 7 : 0}</Text><Text style={styles.statLabel}>Day Streak</Text></View>
          </View>
        </Card>

        <View>
          <Text style={styles.sectionTitle}>Completed Workouts</Text>
          {completedWorkouts.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Ionicons name="checkmark-circle-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No completed workouts yet</Text>
              <Text style={styles.emptyText}>Start your first workout to see it here.</Text>
            </Card>
          ) : (
            <View style={{ gap: 10 }}>
              {completedWorkouts.map((workout) => (
                <Card key={workout.id}>
                  <View style={styles.itemRow}>
                    <View style={styles.itemIcon}><Ionicons name="checkmark-circle" size={20} color={colors.white} /></View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemTitle}>{workout.title}</Text>
                      <View style={styles.itemSubRow}>
                        <Ionicons name="calendar-outline" size={14} color={colors.mutedText} />
                        <Text style={styles.itemDate}>{new Date(workout.date).toLocaleDateString('default', { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
                      </View>
                      <View style={styles.badgeRow}>
                        <Badge label={workout.type} style={styles.outlineBadge} textStyle={styles.outlineBadgeText} />
                        <Text style={styles.dot}>•</Text>
                        <Text style={styles.itemDate}>{workout.duration}</Text>
                      </View>
                    </View>
                  </View>
                </Card>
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
  header: { backgroundColor: '#000000', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 32 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.white },
  headerSubtitle: { color: '#9CA3AF', fontSize: 14, marginTop: 4 },
  stack: { paddingHorizontal: 16, marginTop: -16, gap: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 28, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 12, color: colors.mutedText, marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 10 },
  emptyCard: { alignItems: 'center', paddingVertical: 32, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 14, color: colors.mutedText },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  itemIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  itemTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  itemSubRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  itemDate: { fontSize: 13, color: colors.mutedText },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  outlineBadge: { backgroundColor: colors.white, borderWidth: 1, borderColor: '#D1D5DB' },
  outlineBadgeText: { color: colors.text },
  dot: { color: '#9CA3AF' },
});
