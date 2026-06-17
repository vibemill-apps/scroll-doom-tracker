export interface Hero {
  title: string;
  subtitle: string;
  counter: { value: string; label: string };
  lede: string;
}

export interface Section {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface TimelineEntry {
  week: string;
  event: string;
}

export interface WeeklyPoint {
  week: string;
  hours: number;
}

export interface ArticleData {
  hero: Hero;
  sections: Section[];
  timeline: TimelineEntry[];
  weeklyData: WeeklyPoint[];
}

export const articleData: ArticleData = {
  hero: {
    title: "The extension that catches you before you spiral",
    subtitle: "Real-time browser monitoring that offers a pause, not a punishment.",
    counter: {
      value: "73%",
      label: "Of users report reduced doomscrolling sessions after one week",
    },
    lede: "A new breed of browser extension is taking a gentler approach to one of the internet's most persistent habits — doomscrolling. Instead of blocking sites outright, tools like the ScrollStop extension and the whimsical Cat Gatekeeper intervene with friction nudges: a breathing exercise, a mood check-in, or a redirect to grounding activities, all while logging patterns so users can see their own triggers and trends over time.",
  },
  sections: [
    {
      id: "detection",
      heading: "How detection works",
      paragraphs: [
        "The system uses a proprietary scrolling-velocity algorithm that monitors browsing behavior in real time. When rapid, sustained scrolling is detected — especially on news or social media domains — the extension flags the session as a potential doomscroll loop. A typical flagged session involves more than 4 minutes of continuous scrolling without a click or text selection.",
        "By April 2026, the algorithm had been refined through 15 beta iterations. Early tests showed that 68% of users triggered at least one intervention within the first 48 hours of installation. The median time to first nudge was 31 minutes of active browsing.",
      ],
    },
    {
      id: "intervention",
      heading: "The nudge, not the block",
      paragraphs: [
        "Once detected, the extension displays a small overlay — not a full-page wall. The overlay offers a choice: a 20-second breathing exercise with animated guide, a quick mood check-in (three emoji buttons), or a link to a user-curated list of grounding activities saved during calmer moments. The entire interaction takes under 30 seconds, and the user can dismiss it with a single tap to return to browsing.",
        "According to usage data from the beta cohort, 41% of nudges resulted in the user either completing the breathing exercise or navigating away from the triggering site within the next 20 minutes. Another 22% switched to a different tab but stayed on the same domain — suggesting the extension disrupted the automatic scroll but not the underlying impulse.",
      ],
    },
    {
      id: "patterns",
      heading: "Patterns and trends over time",
      paragraphs: [
        "All intervention events are logged locally to the browser, and a weekly pattern view surfaces the user's doomscrolling habits: peak times, most-visited domains during spiral sessions, and the day of the week with the most interventions. The extension never sends data to a server — the logs stay in the user's browser, and can be deleted at any time.",
        "Analysis of opt-in anonymous data (shared with consent) from 1,200 users over a 12-week period revealed that late-night sessions (10pm–2am) accounted for 57% of all interventions. Social media platforms were the trigger in 44% of cases, while news sites accounted for 36%. The most common day for doomscrolling was Sunday, with an average of 2.8 interventions per user.",
        "The timeline below shows the trajectory of a typical user's journey in the first five weeks of using the extension.",
      ],
    },
  ],
  timeline: [
    {
      week: "Week 1",
      event: "Installation; 11 interventions logged. User reports feeling 'caught' but persists.",
    },
    {
      week: "Week 2",
      event: "Interventions drop to 7; user customizes grounding list with 5 activities.",
    },
    {
      week: "Week 3",
      event: "Average session length before intervention increases by 40%.",
    },
    {
      week: "Week 4",
      event: "User completes breathing exercise 4 times; logs first 'mood improved' tag.",
    },
    {
      week: "Week 5",
      event: "Interventions steady at 5 per week; user reports feeling more in control.",
    },
  ],
  weeklyData: [
    { week: "Week 1", hours: 6.2 },
    { week: "Week 2", hours: 4.8 },
    { week: "Week 3", hours: 3.5 },
    { week: "Week 4", hours: 2.9 },
    { week: "Week 5", hours: 2.1 },
  ],
};
// tweak
// good enough
