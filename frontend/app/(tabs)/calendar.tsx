import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card } from '@/components/UI';
import { colors } from '@/constants/theme';
import { formatMonthYear } from '@/lib/date';
import { getTrainingPlan, getUserProfile } from '@/lib/store';

export default function CalendarScreen() {
  const profile = getUserProfile();
  if (!profile) return <Redirect href="/onboarding" />;
  const workouts = getTrainingPlan(profile);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const workoutsForSelectedDay = useMemo(() => {
    if (!selectedDate) return [];
    return workouts.filter((workout) => {
      const date = new Date(workout.date);
      return date.getDate() === selectedDate.getDate() && date.getMonth() === selectedDate.getMonth() && date.getFullYear() === selectedDate.getFullYear();
    });
  }, [selectedDate, workouts]);

  const getWorkoutTypeStyle = (type: string) => ({
    'Easy Run': { backgroundColor: '#DCFCE7', borderColor: '#86EFAC' },
    'Interval Training': { backgroundColor: '#FFEDD5', borderColor: '#FDBA74' },
    'Long Run': { backgroundColor: '#DBEAFE', borderColor: '#93C5FD' },
    'Tempo Run': { backgroundColor: '#F3E8FF', borderColor: '#C4B5FD' },
    Strength: { backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' },
    Recovery: { backgroundColor: '#F3F4F6', borderColor: '#D1D5DB' },
  }[type] ?? { backgroundColor: '#F3F4F6', borderColor: '#D1D5DB' });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Training Plan</Text>
        <Text style={styles.headerSubtitle}>Your workout calendar</Text>
      </View>

      <View style={styles.stack}>
        <Card>
          <View style={styles.monthHeader}>
            <Pressable onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} style={styles.navButton}><Ionicons name="chevron-back" size={20} color={colors.text} /></Pressable>
            <Text style={styles.monthLabel}>{formatMonthYear(currentMonth)}</Text>
            <Pressable onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} style={styles.navButton}><Ionicons name="chevron-forward" size={20} color={colors.text} /></Pressable>
          </View>

          <View style={styles.grid}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <Text key={day} style={styles.weekday}>{day}</Text>)}
            {Array.from({ length: startingDay }).map((_, index) => <View key={`empty-${index}`} style={styles.emptyCell} />)}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
              const dayWorkouts = workouts.filter((workout) => {
                const workoutDate = new Date(workout.date);
                return workoutDate.getDate() === day && workoutDate.getMonth() === currentMonth.getMonth() && workoutDate.getFullYear() === currentMonth.getFullYear();
              });
              const isToday = new Date().toDateString() === date.toDateString();
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              const hasWorkout = dayWorkouts.length > 0;

              return (
                <Pressable key={day} onPress={() => setSelectedDate(date)} style={[styles.dayCell, isToday && styles.todayCell, isSelected && styles.selectedCell, hasWorkout && styles.workoutCell]}>
                  <Text style={styles.dayNumber}>{day}</Text>
                  {hasWorkout ? <View style={[styles.workoutMarker, getWorkoutTypeStyle(dayWorkouts[0].type)]} /> : null}
                </Pressable>
              );
            })}
          </View>
        </Card>

        {selectedDate && workoutsForSelectedDay.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>{selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
            <View style={{ gap: 10, marginTop: 10 }}>
              {workoutsForSelectedDay.map((workout) => (
                <Link key={workout.id} href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
                  <Pressable>
                    <Card>
                      <View style={styles.cardTop}>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.workoutTitle}>{workout.title}</Text>
                          <Text style={styles.smallMuted}>{workout.description}</Text>
                        </View>
                        <Badge label={workout.type} style={[styles.typeBadge, getWorkoutTypeStyle(workout.type)]} textStyle={styles.typeBadgeText} />
                      </View>
                      <View style={styles.footerRow}>
                        <Badge label={workout.intensity} style={styles.intensityBadge} textStyle={styles.intensityBadgeText} />
                        {workout.completed ? <Badge label="Completed" style={styles.completeBadge} textStyle={styles.completeBadgeText} /> : null}
                      </View>
                    </Card>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        ) : null}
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
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  navButton: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  monthLabel: { fontSize: 18, fontWeight: '700', color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  weekday: { width: '13.4%', textAlign: 'center', fontSize: 12, fontWeight: '600', color: colors.mutedText, paddingBottom: 8 },
  emptyCell: { width: '13.4%', aspectRatio: 1 },
  dayCell: { width: '13.4%', aspectRatio: 1, borderRadius: 12, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  todayCell: { borderColor: '#000000', backgroundColor: '#F3F4F6' },
  selectedCell: { borderColor: '#6B7280' },
  workoutCell: { backgroundColor: colors.white, borderColor: '#E5E7EB' },
  dayNumber: { fontSize: 14, color: colors.text, fontWeight: '600' },
  workoutMarker: { width: 16, height: 6, borderRadius: 999, borderWidth: 1, marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  workoutTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 6 },
  smallMuted: { fontSize: 13, color: colors.mutedText, lineHeight: 18 },
  footerRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  typeBadge: { borderWidth: 1 },
  typeBadgeText: { color: colors.text },
  intensityBadge: { backgroundColor: '#111827' },
  intensityBadgeText: { color: colors.white },
  completeBadge: { backgroundColor: '#DCFCE7' },
  completeBadgeText: { color: '#166534' },
});
