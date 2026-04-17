import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/UI';
import { colors } from '@/constants/theme';
import { formatMonthYear, isSameDate } from '@/lib/date';
import { getTrainingPlan, getUserProfile } from '@/lib/store';

export default function CalendarScreen() {
  const profile = getUserProfile();
  if (!profile) return <Redirect href="/onboarding" />;

  const workouts = getTrainingPlan();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const selectedWorkout = useMemo(() => workouts.find((workout) => isSameDate(new Date(workout.date), selectedDate)), [selectedDate, workouts]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Training Plan</Text>
        <Text style={styles.headerSubtitle}>Tap a date to see the day plan</Text>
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
              const hasWorkout = workouts.some((workout) => isSameDate(new Date(workout.date), date));
              const isToday = isSameDate(new Date(), date);
              const isSelected = isSameDate(selectedDate, date);
              return (
                <Pressable key={day} onPress={() => setSelectedDate(date)} style={[styles.dayCell, isToday && styles.todayCell, isSelected && styles.selectedCell]}>
                  <Text style={[styles.dayNumber, isSelected && styles.dayNumberSelected]}>{day}</Text>
                  {hasWorkout ? <View style={styles.workoutMarker} /> : null}
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>{selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
          {!selectedWorkout ? (
            <Text style={styles.restText}>Rest day</Text>
          ) : (
            <Link href={{ pathname: '/workout/[id]', params: { id: selectedWorkout.id } }} asChild>
              <Pressable style={styles.workoutTab}>
                <View>
                  <Text style={styles.workoutTitle}>{selectedWorkout.title}</Text>
                  <Text style={styles.workoutMeta}>{selectedWorkout.type} • {selectedWorkout.duration}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.text} />
              </Pressable>
            </Link>
          )}
        </Card>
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
  dayCell: { width: '13.4%', aspectRatio: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 6, borderWidth: 1, borderColor: '#E5E7EB' },
  todayCell: { borderColor: '#111827' },
  selectedCell: { backgroundColor: '#111827', borderColor: '#111827' },
  dayNumber: { fontSize: 14, color: colors.text, fontWeight: '600' },
  dayNumberSelected: { color: colors.white },
  workoutMarker: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#111827', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  restText: { fontSize: 16, color: colors.mutedText },
  workoutTab: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  workoutTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  workoutMeta: { marginTop: 4, color: colors.mutedText, fontSize: 13 },
});