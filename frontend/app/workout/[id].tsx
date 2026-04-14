import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, router, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card, PrimaryButton, ProgressBar, SecondaryButton } from '@/components/UI';
import { colors } from '@/constants/theme';
import { getTrainingPlan, getUserProfile, updateWorkoutCompletion } from '@/lib/store';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = getUserProfile();
  if (!profile) return <Redirect href="/onboarding" />;

  const [refreshKey, setRefreshKey] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const workout = useMemo(() => getTrainingPlan(profile).find((item) => item.id === id) ?? null, [profile, id, refreshKey]);
  const isCompleted = Boolean(workout?.completed);

  if (!workout) return <View style={styles.center}><Text>Workout not found.</Text></View>;

  const progressPercent = workout.plan.length ? ((currentPhase + 1) / workout.plan.length) * 100 : 0;

  const handleComplete = () => {
    updateWorkoutCompletion(workout.id, true);
    setRefreshKey((value) => value + 1);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <SecondaryButton title="Back" onPress={() => router.back()} />
        <Text style={styles.title}>{workout.title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.inline}><Ionicons name="time-outline" size={16} color="#9CA3AF" /><Text style={styles.metaText}>{workout.duration}</Text></View>
          <Text style={styles.metaText}>•</Text>
          <Text style={styles.metaText}>{workout.type}</Text>
          <Text style={styles.metaText}>•</Text>
          <Badge label={workout.intensity} style={styles.headerBadge} textStyle={styles.headerBadgeText} />
        </View>
      </View>

      <View style={styles.stack}>
        <Card>
          <View style={styles.coachRow}>
            <View style={styles.aiAvatar}><Text style={styles.aiText}>AI</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Coach's Note</Text>
              <Text style={styles.smallMuted}>{workout.coachNote}</Text>
            </View>
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Workout Details</Text>
          <Text style={[styles.smallMuted, { marginTop: 8, marginBottom: 16 }]}>{workout.description}</Text>
          <View style={styles.overviewRow}>
            <View style={styles.overviewItem}><Ionicons name="time-outline" size={20} color={colors.text} /><Text style={styles.overviewLabel}>Duration</Text><Text style={styles.overviewValue}>{workout.duration}</Text></View>
            <View style={styles.overviewItem}><Ionicons name="flash-outline" size={20} color={colors.text} /><Text style={styles.overviewLabel}>Intensity</Text><Text style={styles.overviewValue}>{workout.intensity}</Text></View>
            <View style={styles.overviewItem}><Ionicons name="heart-outline" size={20} color={colors.text} /><Text style={styles.overviewLabel}>Target HR</Text><Text style={styles.overviewValue}>{workout.intensity === 'Easy' ? '60-70%' : workout.intensity === 'Moderate' ? '70-80%' : '80-90%'}</Text></View>
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Workout Plan</Text>
          {isStarted ? (
            <View style={{ marginTop: 14 }}>
              <View style={styles.rowBetween}><Text style={styles.smallMuted}>Progress</Text><Text style={styles.progressText}>Phase {currentPhase + 1} of {workout.plan.length}</Text></View>
              <View style={{ marginTop: 8 }}><ProgressBar value={progressPercent} trackColor="#E5E7EB" fillColor="#000000" /></View>
            </View>
          ) : null}

          <View style={{ marginTop: 14, gap: 10 }}>
            {workout.plan.map((phase, index) => {
              const isCurrent = isStarted && index === currentPhase;
              const isDone = isStarted && index < currentPhase;
              return (
                <View key={`${phase.name}-${index}`}>
                  <View style={[styles.phaseCard, isCurrent && styles.phaseCurrent, isDone && styles.phaseDone]}>
                    <View style={[styles.phaseBullet, (isCurrent || isDone) && styles.phaseBulletActive]}>
                      {isDone ? <Ionicons name="checkmark" size={16} color={colors.white} /> : <Text style={[styles.phaseBulletText, (isCurrent || isDone) && styles.phaseBulletTextActive]}>{index + 1}</Text>}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.phaseTitle}>{phase.name}</Text>
                      <Text style={styles.smallMuted}>{phase.description}</Text>
                      <Text style={[styles.smallMuted, { marginTop: 4 }]}>{phase.duration}</Text>
                    </View>
                  </View>
                  {index < workout.plan.length - 1 ? <View style={styles.phaseConnector} /> : null}
                </View>
              );
            })}
          </View>

          {!isStarted && !isCompleted ? <View style={{ marginTop: 16 }}><PrimaryButton title="Start Workout" onPress={() => setIsStarted(true)} /></View> : null}
          {isStarted && !isCompleted && currentPhase < workout.plan.length - 1 ? <View style={{ marginTop: 16 }}><PrimaryButton title="Next Phase" onPress={() => setCurrentPhase((value) => value + 1)} /></View> : null}
          {isStarted && !isCompleted && currentPhase === workout.plan.length - 1 ? <View style={{ marginTop: 16 }}><PrimaryButton title="Complete Workout" onPress={handleComplete} /></View> : null}
        </Card>

        {isCompleted ? (
          <Card style={styles.completeCard}>
            <View style={styles.completeHead}>
              <Ionicons name="checkmark-circle" size={24} color={colors.text} />
              <Text style={styles.completeTitle}>Workout Complete!</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.coachRow}>
              <View style={styles.aiAvatar}><Text style={styles.aiText}>AI</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>AI-Generated Summary</Text>
                <Text style={styles.smallMuted}>{workout.aiSummary}</Text>

                <View style={styles.summaryStats}>
                  <View style={styles.summaryItem}>
                    <View style={styles.summaryLabelRow}><Ionicons name="trending-up-outline" size={16} color={colors.text} /><Text style={styles.summaryLabel}>Performance</Text></View>
                    <Text style={styles.summaryValue}>Great</Text>
                  </View>
                  <View style={styles.summaryItem}>
                    <View style={styles.summaryLabelRow}><Ionicons name="heart-outline" size={16} color={colors.text} /><Text style={styles.summaryLabel}>Avg Heart Rate</Text></View>
                    <Text style={styles.summaryValue}>142 bpm</Text>
                  </View>
                </View>

                <View style={styles.tipCard}>
                  <Text style={styles.tipTitle}>💡 Tip for next time</Text>
                  <Text style={styles.tipText}>Your pace was consistent throughout. Try to maintain this rhythm in your next workout.</Text>
                </View>
              </View>
            </View>
            <View style={{ marginTop: 16 }}>
              <PrimaryButton title="Back to Home" onPress={() => router.replace('/(tabs)/home')} />
            </View>
          </Card>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: '#000000', paddingTop: 52, paddingHorizontal: 16, paddingBottom: 20, gap: 12 },
  title: { fontSize: 30, fontWeight: '800', color: colors.white },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { color: '#9CA3AF', fontSize: 14 },
  headerBadge: { backgroundColor: '#1F2937' },
  headerBadgeText: { color: colors.white },
  stack: { padding: 16, gap: 16 },
  coachRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  aiAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  aiText: { color: colors.white, fontWeight: '800' },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  smallMuted: { color: colors.mutedText, fontSize: 14, lineHeight: 20 },
  overviewRow: { flexDirection: 'row', gap: 8 },
  overviewItem: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 16, padding: 12, alignItems: 'center', gap: 4 },
  overviewLabel: { color: colors.mutedText, fontSize: 12 },
  overviewValue: { color: colors.text, fontSize: 13, fontWeight: '700', textAlign: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressText: { color: colors.text, fontWeight: '700', fontSize: 13 },
  phaseCard: { flexDirection: 'row', gap: 12, borderWidth: 2, borderColor: colors.border, borderRadius: 16, padding: 12 },
  phaseCurrent: { borderColor: '#000000', backgroundColor: '#F9FAFB' },
  phaseDone: { borderColor: '#9CA3AF', backgroundColor: '#F3F4F6' },
  phaseBullet: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  phaseBulletActive: { backgroundColor: '#000000' },
  phaseBulletText: { fontWeight: '800', color: colors.text },
  phaseBulletTextActive: { color: colors.white },
  phaseTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  phaseConnector: { width: 2, height: 12, backgroundColor: '#E5E7EB', marginLeft: 13, marginVertical: 4 },
  completeCard: { borderColor: '#000000' },
  completeHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  completeTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  separator: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 12 },
  summaryStats: { flexDirection: 'row', gap: 8, marginTop: 14 },
  summaryItem: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 12, padding: 12 },
  summaryLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  summaryLabel: { fontSize: 12, fontWeight: '600', color: colors.text },
  summaryValue: { fontSize: 22, fontWeight: '800', color: colors.text },
  tipCard: { marginTop: 12, backgroundColor: '#F3F4F6', borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', padding: 12 },
  tipTitle: { fontSize: 12, fontWeight: '700', color: colors.text, marginBottom: 4 },
  tipText: { fontSize: 12, color: colors.mutedText, lineHeight: 18 },
});
