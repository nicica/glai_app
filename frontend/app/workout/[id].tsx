import { useState } from 'react';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card, PrimaryButton, SecondaryButton } from '@/components/UI';
import { colors } from '@/constants/theme';
import { getTrainingPlan, updateWorkoutCompletion } from '@/lib/store';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [refreshKey, setRefreshKey] = useState(0);
  const workout = getTrainingPlan()[refreshKey >= 0 ? 0 : 0] && getTrainingPlan().find((item) => item.id === id);

  if (!workout) return <Redirect href="/(tabs)/home" />;

  const markComplete = () => {
    updateWorkoutCompletion(workout.id, true);
    setRefreshKey((value) => value + 1);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <SecondaryButton title="Back" onPress={() => router.back()} />
        <Text style={styles.title}>{workout.title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.inline}><Ionicons name="calendar-outline" size={16} color="#9CA3AF" /><Text style={styles.metaText}>{new Date(workout.date).toLocaleDateString()}</Text></View>
          <Text style={styles.metaText}>•</Text>
          <Text style={styles.metaText}>{workout.duration}</Text>
          <Text style={styles.metaText}>•</Text>
          <Badge label={workout.done ? 'Done' : 'Planned'} style={styles.headerBadge} textStyle={styles.headerBadgeText} />
        </View>
      </View>

      <View style={styles.stack}>
        <Card>
          <Text style={styles.sectionTitle}>Workout Overview</Text>
          <Text style={[styles.smallMuted, { marginTop: 8 }]}>{workout.description}</Text>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Exercises</Text>
          <View style={styles.exerciseList}>
            {workout.exercises.map((exercise, index) => (
              <View key={`${exercise}-${index}`} style={styles.exerciseRow}>
                <View style={styles.exerciseBullet}><Text style={styles.exerciseBulletText}>{index + 1}</Text></View>
                <Text style={styles.exerciseText}>{exercise}</Text>
              </View>
            ))}
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Detailed Phase Plan</Text>
          <View style={{ marginTop: 14, gap: 10 }}>
            {workout.plan.map((phase, index) => (
              <View key={`${phase.name}-${index}`} style={styles.phaseCard}>
                <View style={styles.phaseBullet}><Text style={styles.phaseBulletText}>{index + 1}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.phaseTitle}>{phase.name}</Text>
                  <Text style={styles.smallMuted}>{phase.description}</Text>
                  <Text style={[styles.smallMuted, { marginTop: 4 }]}>{phase.duration}</Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {!workout.done ? <PrimaryButton title="Mark as completed" onPress={markComplete} /> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: 24 },
  header: { backgroundColor: '#000000', paddingTop: 52, paddingHorizontal: 16, paddingBottom: 20, gap: 12 },
  title: { fontSize: 30, fontWeight: '800', color: colors.white },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { color: '#9CA3AF', fontSize: 14 },
  headerBadge: { backgroundColor: '#1F2937' },
  headerBadgeText: { color: colors.white },
  stack: { padding: 16, gap: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  smallMuted: { color: colors.mutedText, fontSize: 14, lineHeight: 20 },
  exerciseList: { marginTop: 12, gap: 10 },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  exerciseBullet: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  exerciseBulletText: { color: colors.white, fontWeight: '700' },
  exerciseText: { color: colors.text, fontSize: 15, fontWeight: '600', flex: 1 },
  phaseCard: { flexDirection: 'row', gap: 12, borderWidth: 2, borderColor: colors.border, borderRadius: 16, padding: 12 },
  phaseBullet: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  phaseBulletText: { fontWeight: '800', color: colors.text },
  phaseTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
});