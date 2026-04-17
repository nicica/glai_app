import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/UI';
import { colors } from '@/constants/theme';
import { formatMonthYear, toIsoDate } from '@/lib/date';

type Props = {
  visible: boolean;
  value?: string;
  onClose: () => void;
  onSelect: (value: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  title: string;
};

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function inRange(date: Date, min?: Date, max?: Date) {
  const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  if (min) {
    const minTime = new Date(min.getFullYear(), min.getMonth(), min.getDate()).getTime();
    if (normalized < minTime) return false;
  }
  if (max) {
    const maxTime = new Date(max.getFullYear(), max.getMonth(), max.getDate()).getTime();
    if (normalized > maxTime) return false;
  }
  return true;
}

export function DatePickerCalendar({ visible, value, onClose, onSelect, minimumDate, maximumDate, title }: Props) {
  const parsedValue = value ? new Date(value) : undefined;
  const initialMonth = parsedValue && !Number.isNaN(parsedValue.getTime())
    ? parsedValue
    : maximumDate ?? minimumDate ?? new Date();
  const [currentMonth, setCurrentMonth] = useState(new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1));

  const days = useMemo(() => {
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const startingDay = firstDay.getDay();
    return {
      startingDay,
      daysInMonth: lastDay.getDate(),
    };
  }, [currentMonth]);

  const canGoPrevious = !minimumDate || new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 0) >= new Date(minimumDate.getFullYear(), minimumDate.getMonth(), 1);
  const canGoNext = !maximumDate || new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1) <= new Date(maximumDate.getFullYear(), maximumDate.getMonth(), 1);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Card style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>{title}</Text>
            <Pressable onPress={onClose}><Text style={styles.close}>Close</Text></Pressable>
          </View>
          <View style={styles.monthHeader}>
            <Pressable disabled={!canGoPrevious} onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} style={[styles.monthNav, !canGoPrevious && styles.monthNavDisabled]}>
              <Text style={styles.monthNavText}>‹</Text>
            </Pressable>
            <Text style={styles.monthLabel}>{formatMonthYear(currentMonth)}</Text>
            <Pressable disabled={!canGoNext} onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} style={[styles.monthNav, !canGoNext && styles.monthNavDisabled]}>
              <Text style={styles.monthNavText}>›</Text>
            </Pressable>
          </View>
          <View style={styles.grid}>
            {WEEK_DAYS.map((day) => <Text key={day} style={styles.weekday}>{day}</Text>)}
            {Array.from({ length: days.startingDay }).map((_, index) => <View key={`empty-${index}`} style={styles.emptyCell} />)}
            {Array.from({ length: days.daysInMonth }).map((_, index) => {
              const day = index + 1;
              const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
              const enabled = inRange(date, minimumDate, maximumDate);
              const selected = parsedValue && !Number.isNaN(parsedValue.getTime()) ? isSameDay(date, parsedValue) : false;
              return (
                <Pressable
                  key={day}
                  disabled={!enabled}
                  onPress={() => {
                    onSelect(toIsoDate(date));
                    onClose();
                  }}
                  style={[styles.dayCell, selected && styles.dayCellSelected, !enabled && styles.dayCellDisabled]}
                >
                  <Text style={[styles.dayText, selected && styles.dayTextSelected, !enabled && styles.dayTextDisabled]}>{day}</Text>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 16 },
  modalCard: { padding: 18 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '800', color: colors.text },
  close: { color: colors.text, fontWeight: '600' },
  monthHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  monthNav: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F4F6' },
  monthNavDisabled: { opacity: 0.35 },
  monthNavText: { fontSize: 20, color: colors.text, fontWeight: '700' },
  monthLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  weekday: { width: '13.4%', textAlign: 'center', fontSize: 12, color: colors.mutedText, paddingBottom: 8, fontWeight: '600' },
  emptyCell: { width: '13.4%', aspectRatio: 1 },
  dayCell: { width: '13.4%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 6, borderRadius: 12, backgroundColor: '#F9FAFB' },
  dayCellSelected: { backgroundColor: '#111827' },
  dayCellDisabled: { backgroundColor: '#F3F4F6' },
  dayText: { color: colors.text, fontWeight: '600' },
  dayTextSelected: { color: colors.white },
  dayTextDisabled: { color: '#D1D5DB' },
});
