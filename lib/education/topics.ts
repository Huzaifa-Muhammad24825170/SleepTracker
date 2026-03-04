import { type EducationTopic } from "@/lib/education/types";

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: "consistent-routine",
    title: "Importance of a Consistent Sleep Routine",
    icon: "time-outline",
    description: "A regular bedtime and wake time trains your body clock and makes sleep feel more natural.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Your body follows a 24-hour rhythm called the circadian rhythm.",
          "Keeping a steady schedule helps your brain release sleep hormones at the right time.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Irregular sleep times can make it harder to fall asleep.",
          "Consistency improves sleep quality, mood, and daytime focus.",
          "Even weekends count, so try to keep sleep times close.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Bedtime reminders and schedule settings support a stable routine.",
          "Streaks reward repeating healthy timing habits.",
        ],
      },
    ],
  },
  {
    id: "sleep-stages",
    title: "Sleep Stages and Why They Matter",
    icon: "moon-outline",
    description: "Sleep has different stages, and each one supports recovery in a different way.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "You move through light, deep, and REM sleep multiple times each night.",
          "Good sleep is about stage balance, not just total hours.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Light sleep helps your body settle and transition.",
          "Deep sleep supports physical repair and immune function.",
          "REM sleep supports memory, learning, and emotion processing.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Tracking tools estimate restful vs disturbed sleep patterns.",
          "Insights help you compare nights and improve routine quality.",
        ],
      },
    ],
  },
  {
    id: "melatonin-light",
    title: "Melatonin and Light Exposure",
    icon: "sunny-outline",
    description: "Light, especially blue light, can delay sleep by suppressing melatonin.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Melatonin tells your body it is time to sleep.",
          "Evening screen light can delay melatonin release.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Dim lights in the evening to help your body wind down.",
          "Try to reduce screen time before bed.",
          "Morning daylight helps reset your sleep clock.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Wind-down reminders encourage healthier evening habits.",
          "Dark theme support reduces bright-night screen strain.",
        ],
      },
    ],
  },
  {
    id: "soundscapes-music",
    title: "Soundscapes and Music for Sleep",
    icon: "musical-notes-outline",
    description: "Calming audio can lower mental noise and help your brain settle.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Steady sounds mask sudden noises that can wake you.",
          "Gentle audio can reduce tension and bedtime overthinking.",
        ],
      },
      {
        title: "Key points",
        points: [
          "White noise helps block unpredictable sounds.",
          "Nature audio and soft music support slower breathing.",
          "Predictable sound patterns can reduce racing thoughts.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Sleep Aid audio sessions are designed for calm pre-sleep routines.",
          "Timer and fade-out options help create a smoother transition to sleep.",
        ],
      },
    ],
  },
  {
    id: "sleep-hygiene",
    title: "Sleep Hygiene",
    icon: "bed-outline",
    description: "Daily habits strongly influence how quickly you fall asleep and how rested you feel.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Good sleep hygiene creates the conditions for better sleep.",
          "Small behaviors repeated daily can have large long-term effects.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Keep your room cool, dark, and quiet.",
          "Avoid caffeine and heavy sugar late in the day.",
          "Build a short, repeatable pre-sleep routine.",
          "Limit long naps that can shift nighttime sleep.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Checklist and reminder tools help reinforce healthy nightly steps.",
          "Sleep logs highlight behavior patterns that affect sleep quality.",
        ],
      },
    ],
  },
  {
    id: "sleep-tracking-science",
    title: "Science of Sleep Tracking",
    icon: "analytics-outline",
    description: "Trackers are best for spotting patterns over time, not making medical diagnoses.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Understanding limits helps you use sleep data correctly.",
          "Trend-based tracking is often more useful than a single score.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Most trackers estimate sleep from movement, sound, and timing.",
          "Night-to-night data can vary naturally.",
          "Longer tracking windows reveal clearer behavior patterns.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Sleep logs and charts show trends across days and weeks.",
          "Insights help you test habit changes and review results.",
        ],
      },
    ],
  },
  {
    id: "morning-mood",
    title: "Morning Mood Tracking",
    icon: "happy-outline",
    description: "How you feel in the morning is often one of the best signals of sleep quality.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "You might sleep long hours but still wake up low-energy.",
          "Mood trends can reveal sleep issues that duration alone misses.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Morning check-ins capture emotional and energy patterns.",
          "Tracking over time shows what habits improve your day.",
          "Stress-related sleep problems often appear in mood trends first.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Morning check-in screens connect last-night behavior to next-day feeling.",
          "Tagging and notes help explain good and bad mornings.",
        ],
      },
    ],
  },
  {
    id: "gamification-habits",
    title: "Gamification and Habit Building",
    icon: "trophy-outline",
    description: "Small rewards can make healthy routines easier to repeat.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Motivation drops when habits feel like chores.",
          "Progress signals keep users engaged long enough to build consistency.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Streaks and milestones reinforce repeat behavior.",
          "Visible progress helps users stay focused.",
          "Small wins can make routine changes feel achievable.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "XP, badges, and streak counters reward consistency.",
          "Companion progression turns long-term habit building into a visible journey.",
        ],
      },
    ],
  },
  {
    id: "stress-relaxation",
    title: "Stress and Relaxation",
    icon: "leaf-outline",
    description: "Stress can keep your nervous system alert when your body needs to rest.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "High stress can delay sleep and reduce sleep quality.",
          "A calming pre-sleep routine helps shift your body into rest mode.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Breathing, journaling, and stretching can lower pre-sleep tension.",
          "A predictable wind-down routine signals safety to your nervous system.",
          "Reducing mental stimulation before bed improves sleep onset.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Breathing, relaxation, and wind-down tools support lower stress at night.",
          "Night ritual tracking helps build calm, repeatable evening patterns.",
        ],
      },
    ],
  },
  {
    id: "long-term-tracking",
    title: "Long-Term Sleep Tracking",
    icon: "calendar-outline",
    description: "One night can be misleading; trends over time are more useful.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Sleep naturally changes from night to night.",
          "Long-term patterns better reflect lifestyle impact.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Use weekly and monthly trends to guide decisions.",
          "Look for repeated triggers behind poor sleep.",
          "Test one routine change at a time and monitor results.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Insights and history views make trend analysis easier.",
          "Logs plus mood tags help identify what actually works for you.",
        ],
      },
    ],
  },
  {
    id: "sleep-performance",
    title: "Sleep and Academic / Work Performance",
    icon: "school-outline",
    description: "Sleep quality affects memory, focus, judgment, and productivity.",
    sections: [
      {
        title: "Why it matters",
        points: [
          "Poor sleep can reduce working memory and decision quality.",
          "Most adults perform best with roughly 7 to 8.5 hours of sleep.",
        ],
      },
      {
        title: "Key points",
        points: [
          "Better sleep supports learning, concentration, and reaction speed.",
          "Your ideal sleep duration can differ slightly from others.",
          "Regular feedback helps optimize schedule and recovery.",
        ],
      },
      {
        title: "How this connects to features in the app",
        points: [
          "Schedule settings and check-ins help tune routines for daytime performance.",
          "Progress tracking makes it easier to measure whether changes improve focus.",
        ],
      },
    ],
  },
];
