import type { UserProfile, Workout } from './types';

export function generateTrainingPlan(profile: UserProfile): Workout[] {
  const today = new Date();
  const workouts: Workout[] = [];

  // Marathon training
  if (profile.eventType === "marathon" || profile.eventType === "half-marathon") {
    const marathonWorkouts = [
      {
        id: "workout-1",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString(),
        title: "Easy Recovery Run",
        type: "Easy Run",
        duration: "45 min",
        intensity: "Easy",
        description: "A comfortable pace run to build aerobic base. Focus on maintaining an easy conversational pace throughout.",
        coachNote: "Today's focus is on active recovery and building your aerobic base. Keep the effort easy - you should be able to hold a conversation throughout. This run helps your body adapt to training stress while staying fresh for harder workouts ahead.",
        aiSummary: "Excellent work on maintaining an easy pace throughout the run! Your heart rate stayed in the target zone and your cadence was consistent at 165 steps per minute. This recovery run will help you absorb the harder training sessions. Keep prioritizing these easy runs - they build the foundation for your marathon success.",
        completed: true,
        plan: [
          {
            name: "Warm-up",
            description: "Start with a slow jog and dynamic stretches",
            duration: "10 min",
          },
          {
            name: "Main Run",
            description: "Maintain easy conversational pace, zone 2 heart rate",
            duration: "30 min",
          },
          {
            name: "Cool-down",
            description: "Slow jog and light stretching",
            duration: "5 min",
          },
        ],
      },
      {
        id: "workout-2",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toISOString(),
        title: "Interval Training",
        type: "Interval Training",
        duration: "60 min",
        intensity: "Hard",
        description: "Speed work session with 6x800m repeats at 5K pace with 2-minute recovery jogs.",
        coachNote: "Interval training is crucial for building speed and improving your lactate threshold. Today we're working on 800m repeats at your 5K race pace. Focus on maintaining consistent splits across all intervals. The recovery jogs are important - use them to bring your heart rate down before the next effort.",
        aiSummary: "Outstanding interval session! You nailed the pacing on all 6 repeats, with splits ranging from 3:15 to 3:20. Your heart rate recovery between intervals improved as the workout progressed, showing good fitness adaptation. Your form remained strong even on the final repeat. This session will translate to improved race pace endurance.",
        completed: true,
        plan: [
          {
            name: "Warm-up",
            description: "Easy jog plus dynamic drills",
            duration: "15 min",
          },
          {
            name: "Intervals",
            description: "6x800m at 5K pace, 2min recovery between each",
            duration: "35 min",
          },
          {
            name: "Cool-down",
            description: "Easy jog and stretching",
            duration: "10 min",
          },
        ],
      },
      {
        id: "workout-3",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2).toISOString(),
        title: "Tempo Run",
        type: "Tempo Run",
        duration: "50 min",
        intensity: "Moderate",
        description: "Sustained effort at marathon pace plus 15-20 seconds per mile. Builds lactate threshold.",
        coachNote: "Tempo runs teach your body to sustain faster paces for longer periods. Today's tempo should feel 'comfortably hard' - you're working but it's sustainable. This pace is slightly faster than your goal marathon pace. Use this session to practice your race day rhythm and breathing pattern.",
        aiSummary: "Great tempo run execution! You maintained a steady 7:45/mile pace for the 20-minute tempo portion, right in your target zone. Your breathing was controlled and heart rate averaged 165 bpm. Notice how the pace felt easier in the second half? That's your body adapting to the tempo effort. This fitness will carry over beautifully to race day.",
        completed: true,
        plan: [
          {
            name: "Warm-up",
            description: "Easy pace to prepare for tempo effort",
            duration: "15 min",
          },
          {
            name: "Tempo Effort",
            description: "20 minutes at marathon pace + 15-20 sec/mile",
            duration: "20 min",
          },
          {
            name: "Cool-down",
            description: "Easy jog back down",
            duration: "15 min",
          },
        ],
      },
      {
        id: "workout-4",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4).toISOString(),
        title: "Long Run",
        type: "Long Run",
        duration: "90 min",
        intensity: "Easy",
        description: "Build endurance with a long steady run. Practice race day nutrition and hydration.",
        coachNote: "The long run is the cornerstone of marathon training. Today's focus is time on your feet at an easy, sustainable pace. This run builds your aerobic engine and teaches your body to burn fat for fuel. Practice your race day fueling strategy - take in 30-60g of carbs per hour. Don't worry about pace - effort and time are what matter.",
        aiSummary: "Phenomenal long run! You covered 11.5 miles at an easy 9:15/mile average pace, perfect for building endurance without overtraining. Your heart rate stayed in zone 2 for 85% of the run, showing excellent aerobic development. You took in nutrition at 30 and 60 minutes as planned - great race prep! Your body is adapting well to the increased mileage.",
        completed: false,
        plan: [
          {
            name: "Start Easy",
            description: "Begin at very comfortable pace, first 2 miles easy",
            duration: "20 min",
          },
          {
            name: "Steady State",
            description: "Maintain comfortable pace, practice nutrition every 30min",
            duration: "60 min",
          },
          {
            name: "Finish Strong",
            description: "Final 10 minutes at comfortable pace",
            duration: "10 min",
          },
        ],
      },
      {
        id: "workout-5",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 6).toISOString(),
        title: "Easy Recovery Run",
        type: "Easy Run",
        duration: "40 min",
        intensity: "Easy",
        description: "Short, easy-paced recovery run. Keep heart rate low and focus on form.",
        coachNote: "After yesterday's long run, your body needs active recovery. This short, easy run promotes blood flow to fatigued muscles and helps clear metabolic waste. Keep the effort truly easy - this isn't a workout, it's recovery. If you're feeling particularly tired, it's okay to cut this short or even take a complete rest day.",
        aiSummary: "Perfect recovery run! You kept the pace easy at 9:45/mile with heart rate averaging just 135 bpm - exactly where it should be. Your legs are recovering well from the weekend long run. These easier efforts are just as important as the hard workouts. They allow your body to adapt and grow stronger. You're showing great discipline with your pacing.",
        completed: false,
        plan: [
          {
            name: "Warm-up",
            description: "Very gentle start, listen to your body",
            duration: "5 min",
          },
          {
            name: "Easy Running",
            description: "Maintain truly easy pace, focus on relaxed form",
            duration: "30 min",
          },
          {
            name: "Cool-down",
            description: "Walk and gentle stretching",
            duration: "5 min",
          },
        ],
      },
    ];
    workouts.push(...marathonWorkouts);
  }

  // HYROX training
  if (profile.eventType === "hyrox") {
    const hyroxWorkouts = [
      {
        id: "workout-1",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString(),
        title: "Run + Row Combo",
        type: "Interval Training",
        duration: "60 min",
        intensity: "Hard",
        description: "Alternate between 1km runs and 500m rows. 4 rounds total. Practice race transitions.",
        coachNote: "HYROX is all about transitions and maintaining output when fatigued. Today we're simulating the race format with run-row combinations. Focus on smooth transitions between movements. Your rowing should be powerful but sustainable - you have running immediately after. Practice your breathing pattern for both modalities.",
        aiSummary: "Fantastic HYROX simulation! Your run splits were consistent (4:15-4:25/km) and row times stayed strong (1:48-1:52/500m). Most impressive was your transition efficiency - you minimized rest and kept moving. Your heart rate management showed great fitness, recovering quickly between efforts. This workout builds the specific endurance HYROX demands.",
        completed: true,
        plan: [
          {
            name: "Warm-up",
            description: "Light jog and rowing prep",
            duration: "10 min",
          },
          {
            name: "Main Set",
            description: "4 rounds: 1km run + 500m row, minimal transition time",
            duration: "45 min",
          },
          {
            name: "Cool-down",
            description: "Easy movement and stretching",
            duration: "5 min",
          },
        ],
      },
      {
        id: "workout-2",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toISOString(),
        title: "Strength Circuit",
        type: "Strength",
        duration: "50 min",
        intensity: "Moderate",
        description: "HYROX-specific exercises: sled push, sled pull, wall balls, burpee broad jumps.",
        coachNote: "Today's strength work targets the exact movements you'll face on race day. Focus on technique over speed initially - good form prevents injury and improves efficiency. The sled work builds powerful leg drive, wall balls develop shoulder endurance, and burpee broad jumps combine power with cardio. Rest as needed between sets to maintain quality.",
        aiSummary: "Solid strength session! Your sled push technique improved significantly - staying low and driving with your legs. Wall balls were consistent at 20 reps per set with good depth on squats. Burpee broad jumps showed explosive power. This specific strength training will translate directly to faster station times on race day. Your work capacity is building nicely.",
        completed: true,
        plan: [
          {
            name: "Movement Prep",
            description: "Dynamic warm-up, activation exercises",
            duration: "10 min",
          },
          {
            name: "Circuit Work",
            description: "4 sets: Sled push 25m, Sled pull 25m, 20 wall balls, 10 burpee broad jumps",
            duration: "35 min",
          },
          {
            name: "Cool-down",
            description: "Stretching and mobility work",
            duration: "5 min",
          },
        ],
      },
      {
        id: "workout-3",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3).toISOString(),
        title: "Steady State Run",
        type: "Easy Run",
        duration: "45 min",
        intensity: "Easy",
        description: "Comfortable pace run to build aerobic base. Essential for HYROX endurance.",
        coachNote: "While HYROX includes strength stations, the running component is what connects everything. Building a strong aerobic base through easy runs improves your ability to recover between stations and maintain pace throughout the race. Keep today truly easy - this builds the foundation for harder workouts.",
        aiSummary: "Excellent easy run! Pace was controlled at 5:45/km with heart rate staying in zone 2. Your running economy is improving - the same pace feels easier than weeks ago. These aerobic base runs are crucial for HYROX success. They build the endurance that allows you to run hard between stations without burning out. Keep prioritizing these easy efforts.",
        completed: false,
        plan: [
          {
            name: "Warm-up",
            description: "Easy jog to loosen up",
            duration: "5 min",
          },
          {
            name: "Steady Run",
            description: "Maintain easy conversational pace throughout",
            duration: "35 min",
          },
          {
            name: "Cool-down",
            description: "Walk and light stretching",
            duration: "5 min",
          },
        ],
      },
    ];
    workouts.push(...hyroxWorkouts);
  }

  // OCR training
  if (profile.eventType === "ocr") {
    const ocrWorkouts = [
      {
        id: "workout-1",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString(),
        title: "Obstacle Practice",
        type: "Strength",
        duration: "60 min",
        intensity: "Hard",
        description: "Practice OCR-specific movements: rope climbs, monkey bars, wall climbs, carries.",
        coachNote: "OCR success requires mastering specific skills under fatigue. Today we're drilling key obstacle movements. Focus on efficient technique - strength matters, but so does skill. Practice explosive pulling for rope climbs, maintaining grip on monkey bars, and explosive leg drive for walls. These skills must be automatic on race day.",
        aiSummary: "Outstanding obstacle session! Your rope climb technique is dialed in - feet are gripping well and you're using legs efficiently. Monkey bars showed improved grip endurance. Wall climbs were explosive with good foot placement. The carries demonstrated solid core stability. Your movement efficiency is improving, which saves energy for the runs between obstacles.",
        completed: true,
        plan: [
          {
            name: "Warm-up",
            description: "General movement prep and grip activation",
            duration: "10 min",
          },
          {
            name: "Obstacle Drills",
            description: "Rotate through: rope climbs, monkey bars, wall climbs, sandbag carries",
            duration: "45 min",
          },
          {
            name: "Cool-down",
            description: "Stretching, focus on forearms and shoulders",
            duration: "5 min",
          },
        ],
      },
      {
        id: "workout-2",
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2).toISOString(),
        title: "Trail Run with Burpees",
        type: "Interval Training",
        duration: "50 min",
        intensity: "Moderate",
        description: "Technical trail running with 30 burpees every 10 minutes. Simulates penalty stations.",
        coachNote: "This workout combines trail running's technical demands with the penalty burpees you'll face if you miss obstacles. The trail running builds ankle stability and proprioception needed for uneven terrain. Breaking for burpees when fatigued teaches you to manage your heart rate and recover quickly. Embrace the challenge!",
        aiSummary: "Impressive workout! You navigated the technical trail section well, maintaining focus on foot placement. The burpee sets were completed efficiently despite fatigue - your recovery time between reps improved. Heart rate management was solid - you controlled the spike from burpees and recovered during running. This mental and physical toughness will serve you well in races.",
        completed: false,
        plan: [
          {
            name: "Warm-up",
            description: "Easy trail jog, activate stabilizers",
            duration: "10 min",
          },
          {
            name: "Main Work",
            description: "Trail run, stop every 10min for 30 burpees",
            duration: "35 min",
          },
          {
            name: "Cool-down",
            description: "Easy jog and stretching",
            duration: "5 min",
          },
        ],
      },
    ];
    workouts.push(...ocrWorkouts);
  }

  return workouts;
}
