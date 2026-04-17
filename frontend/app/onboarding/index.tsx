import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { PrimaryButton, ProgressBar, SecondaryButton } from '@/components/UI';
import { colors } from '@/constants/theme';
import { saveUserProfile } from '@/lib/store';
import type { UserProfile } from '@/lib/types';

const initialProfile: UserProfile = {
  name: '',
  email: '',
  dateOfBirth: '',
  fitnessLevel: '',
  goal: '',
  eventType: '',
  eventDate: '',
  daysPerWeek: '',
  experience: '',
};

function ChoiceChip({ label, selected, onPress, subtitle }: { label: string; selected: boolean; onPress: () => void; subtitle?: string; }) {
  return (
    <Pressable onPress={onPress} style={[styles.choice, selected && styles.choiceSelected]}>
      <Text style={[styles.choiceLabel, selected && styles.choiceLabelSelected]}>{label}</Text>
      {subtitle ? <Text style={[styles.choiceSubtitle, selected && styles.choiceLabelSelected]}>{subtitle}</Text> : null}
    </Pressable>
  );
}

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const totalSteps = 8;
  const progress = ((step + 1) / totalSteps) * 100;

  const canProceed = useMemo(() => {
    switch (step) {
      case 0: return profile.name.trim().length > 0;
      case 1: return Boolean(profile.email);
      case 2: return Boolean(profile.dateOfBirth);
      case 3: return Boolean(profile.fitnessLevel);
      case 4: return Boolean(profile.goal);
      case 5: return Boolean(profile.eventType);
      case 6: return Boolean(profile.eventDate);
      case 7: return Boolean(profile.daysPerWeek && profile.experience);
      default: return false;
    }
  }, [profile, step]);

  const updateProfile = <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => setProfile((current) => ({ ...current, [field]: value }));

  const handleNext = async () => {
  if (step < totalSteps - 1) {
    setStep((current) => current + 1);
    return;
  }

  try {
    const response = await fetch('http://192.168.0.20:5000/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: profile.email,
        user_data: {
          name: profile.name,
          dateOfBirth: profile.dateOfBirth,
          fitnessLevel: profile.fitnessLevel,
          goal: profile.goal,
          eventType: profile.eventType,
          eventDate: profile.eventDate,
          daysPerWeek: profile.daysPerWeek,
          experience: profile.experience,
        },
      }),
    });

    const user = await response.json();

    saveUserProfile(profile);

    router.replace('/(tabs)/home');
  } catch (error) {
    console.error('Failed to create user:', error);
  }
};

  return (
    <View style={styles.gradient}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.progressWrap}>
            <ProgressBar value={progress} trackColor="rgba(255,255,255,0.2)" fillColor="#FFFFFF" />
            <Text style={styles.stepText}>Step {step + 1} of {totalSteps}</Text>
          </View>
          <View style={styles.panel}>
            {step === 0 && <><Text style={styles.title}>Welcome 👋</Text><Text style={styles.subtitle}>Let's personalize your training journey.</Text><Text style={styles.fieldLabel}>What's your name?</Text><TextInput value={profile.name} onChangeText={(text) => updateProfile('name', text)} placeholder="Enter your name" style={styles.input} placeholderTextColor="#9CA3AF" /></>}
            {step === 1 && <><Text style={styles.title}>Email</Text><Text style={styles.subtitle}>What's your email?</Text><Text style={styles.fieldLabel}>We'll send you updates</Text><TextInput value={profile.email} onChangeText={(text) => updateProfile('email', text)} placeholder="Enter your email" style={styles.input} placeholderTextColor="#9CA3AF" autoCapitalize="none" /></>}
            {step === 2 && <><Text style={styles.title}>Date of Birth</Text><Text style={styles.subtitle}>When were you born?</Text><Text style={styles.fieldLabel}>Use YYYY-MM-DD</Text><TextInput value={profile.dateOfBirth} onChangeText={(text) => updateProfile('dateOfBirth', text)} placeholder="1998-07-22" style={styles.input} placeholderTextColor="#9CA3AF" autoCapitalize="none" /></>}
            {step === 3 && <><Text style={styles.title}>Fitness Level</Text><Text style={styles.subtitle}>How would you describe your current fitness?</Text><ChoiceChip label="Beginner" subtitle="Just starting out" selected={profile.fitnessLevel === 'beginner'} onPress={() => updateProfile('fitnessLevel', 'beginner')} /><ChoiceChip label="Intermediate" subtitle="Regular training experience" selected={profile.fitnessLevel === 'intermediate'} onPress={() => updateProfile('fitnessLevel', 'intermediate')} /><ChoiceChip label="Advanced" subtitle="Experienced athlete" selected={profile.fitnessLevel === 'advanced'} onPress={() => updateProfile('fitnessLevel', 'advanced')} /></>}
            {step === 4 && <><Text style={styles.title}>Your Goal</Text><Text style={styles.subtitle}>What do you want to achieve?</Text><ChoiceChip label="Lose Weight" selected={profile.goal === 'lose-weight'} onPress={() => updateProfile('goal', 'lose-weight')} /><ChoiceChip label="Build Muscle" selected={profile.goal === 'build-muscle'} onPress={() => updateProfile('goal', 'build-muscle')} /><ChoiceChip label="Improve Endurance" selected={profile.goal === 'improve-endurance'} onPress={() => updateProfile('goal', 'improve-endurance')} /><ChoiceChip label="General Fitness" selected={profile.goal === 'general-fitness'} onPress={() => updateProfile('goal', 'general-fitness')} /></>}
            {step === 5 && <><Text style={styles.title}>Event Type</Text><Text style={styles.subtitle}>What are you training for?</Text>{[['marathon','Marathon (42.2 km)'],['half-marathon','Half Marathon (21.1 km)'],['hyrox','HYROX'],['ocr','OCR (Obstacle Course Racing)'],['10k','10K Run']].map(([value, label]) => <ChoiceChip key={value} label={label} selected={profile.eventType === value} onPress={() => updateProfile('eventType', value)} />)}</>}
            {step === 6 && <><Text style={styles.title}>Event Date</Text><Text style={styles.subtitle}>When is your race?</Text><Text style={styles.fieldLabel}>Use YYYY-MM-DD</Text><TextInput value={profile.eventDate} onChangeText={(text) => updateProfile('eventDate', text)} placeholder="2026-09-15" style={styles.input} placeholderTextColor="#9CA3AF" autoCapitalize="none" /></>}
            {step === 7 && <><Text style={styles.title}>Training Setup</Text><Text style={styles.subtitle}>How often do you want to train?</Text><Text style={styles.fieldLabel}>Days per week</Text><View style={styles.rowWrap}>{['3','4','5','6'].map((value) => <View key={value} style={styles.rowItem}><ChoiceChip label={`${value} days`} selected={profile.daysPerWeek === value} onPress={() => updateProfile('daysPerWeek', value)} /></View>)}</View><Text style={[styles.fieldLabel, { marginTop: 12 }]}>Experience</Text><ChoiceChip label="Never trained for an event" selected={profile.experience === 'never'} onPress={() => updateProfile('experience', 'never')} /><ChoiceChip label="Completed a few events" selected={profile.experience === 'few'} onPress={() => updateProfile('experience', 'few')} /><ChoiceChip label="Experienced racer" selected={profile.experience === 'many'} onPress={() => updateProfile('experience', 'many')} /></>}
          </View>
          <View style={styles.navigationButtons}>
            {step > 0 ? <View style={styles.backButton}><SecondaryButton title="Back" onPress={() => setStep((current) => current - 1)} /></View> : null}
            <View style={styles.nextButton}><PrimaryButton title={step === totalSteps - 1 ? 'Finish' : 'Next'} onPress={handleNext} disabled={!canProceed} /></View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gradient: { flex: 1, backgroundColor: '#000000' },
  container: { flexGrow: 1, padding: 20, justifyContent: 'center' },
  progressWrap: { marginBottom: 24 },
  stepText: { color: colors.white, marginTop: 10, fontSize: 14, fontWeight: '600' },
  panel: { backgroundColor: colors.white, borderRadius: 28, padding: 22, gap: 12 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.mutedText, fontSize: 15, marginBottom: 8 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14, fontSize: 16, color: colors.text },
  choice: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 14, backgroundColor: colors.white },
  choiceSelected: { borderColor: '#000000', backgroundColor: '#F3F4F6' },
  choiceLabel: { fontSize: 15, fontWeight: '700', color: colors.text },
  choiceLabelSelected: { color: colors.text },
  choiceSubtitle: { fontSize: 13, color: colors.mutedText, marginTop: 4 },
  navigationButtons: { flexDirection: 'row', gap: 12, marginTop: 16 },
  backButton: { flex: 1 },
  nextButton: { flex: 1 },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  rowItem: { width: '50%', paddingHorizontal: 4, marginBottom: 8 },
});
