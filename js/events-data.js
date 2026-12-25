// Update GOOGLE_FORM_URL once your registration form is live.
// Edit event descriptions, rules, timings, and prizes anytime here.

const SYMPOSIUM_CONFIG = {
  googleFormUrl: 'https://forms.gle/ypg5up9DM85cABSz5',
  fee: '₹200 per participant',
  deadline: 'February 10, 2027'
};

// Crisp inline pixel-art SVGs for the 3 Technical Events (no extra image files needed)
const EVENT_ICONS = {
  paper: `
    <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="5" fill="#f2ead3"/>
      <rect x="3" y="3" width="4" height="3" fill="#fffdf7"/>
      <rect x="9" y="3" width="4" height="3" fill="#fffdf7"/>
      <rect x="7" y="2" width="2" height="5" fill="#c7b287"/>
      <rect x="1" y="6" width="14" height="2" fill="#8f5d32"/>
      <rect x="2" y="7" width="12" height="1" fill="#6b4220"/>
      <rect x="6" y="8" width="4" height="5" fill="#7d4f28"/>
      <rect x="7" y="8" width="2" height="5" fill="#9c6638"/>
      <rect x="3" y="13" width="10" height="2" fill="#5c381b"/>
      <rect x="4" y="13" width="8" height="1" fill="#8f5d32"/>
    </svg>`,
  webverse: `
    <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="9" fill="#23262d"/>
      <rect x="3" y="3" width="10" height="7" fill="#3a404c"/>
      <rect x="4" y="4" width="3" height="2" fill="#e53935"/>
      <rect x="8" y="4" width="4" height="1" fill="#4fc3f7"/>
      <rect x="8" y="6" width="3" height="1" fill="#81c784"/>
      <rect x="4" y="7" width="8" height="2" fill="#546072"/>
      <rect x="6" y="11" width="4" height="2" fill="#595f6b"/>
      <rect x="4" y="13" width="8" height="2" fill="#7a8291"/>
      <rect x="5" y="13" width="6" height="1" fill="#9ea6b5"/>
    </svg>`,
  logical: `
    <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="11" y="2" width="3" height="3" fill="#37e0d2"/>
      <rect x="12" y="2" width="2" height="2" fill="#8ff9f0"/>
      <rect x="9" y="4" width="3" height="3" fill="#26b8ac"/>
      <rect x="10" y="4" width="2" height="2" fill="#5ff0e4"/>
      <rect x="7" y="6" width="3" height="3" fill="#26b8ac"/>
      <rect x="8" y="6" width="2" height="2" fill="#37e0d2"/>
      <rect x="4" y="7" width="3" height="2" fill="#187872"/>
      <rect x="7" y="9" width="2" height="3" fill="#187872"/>
      <rect x="5" y="9" width="2" height="2" fill="#7a512a"/>
      <rect x="3" y="11" width="2" height="2" fill="#613d1d"/>
      <rect x="2" y="12" width="2" height="2" fill="#4a2e14"/>
    </svg>`
};

const EVENTS_DATA = {
  technical: [
    {
      id: 'paper-presentation',
      title: 'Paper Presentation / Idea Presentation',
      category: 'Technical Event',
      iconType: 'svg',
      iconKey: 'paper',
      shortDesc: 'Share innovative research & breakthrough tech ideas.',
      cardMeta: 'Team: 1–3 Members  |  Time: 8–10 Mins',
      actionTag: '[ Ready to Present ]',
      status: '[ REGISTRATION OPEN ]',
      teamSize: '1 – 3 Members',
      venue: 'CSE Department Labs / Seminar Hall',
      dateTime: 'Feb 12, 2027 | 10:00 AM onwards',
      rules: [
        'Open to all college students (any department/branch).',
        'Topics: AI/ML, Cybersecurity, Cloud Computing, Web 3.0, IoT, Blockchain, and any innovative computer science/engineering concepts.',
        'Presentation Time: 8 minutes presentation + 2 minutes Q&A.',
        'Participants must submit abstract/slides by February 10, 2027.',
        'Judging criteria: Innovation, Technical Depth, Presentation, and Q&A.'
      ],
      prizes: {
        first: 'Cash Prize + Trophy + Certificate',
        second: 'Cash Prize + Certificate',
        note: 'Participation certificate for all registered attendees.'
      }
    },
    {
      id: 'web-verse',
      title: 'Web Verse',
      category: 'Technical Event',
      iconType: 'svg',
      iconKey: 'webverse',
      shortDesc: 'Design and craft responsive, fast-paced web creations.',
      cardMeta: 'Team: 1–2 Members  |  Web Crafting Challenge',
      actionTag: '[ Enter the Verse ]',
      status: '[ REGISTRATION OPEN ]',
      teamSize: '1 – 2 Members',
      venue: 'CSE Department Labs',
      dateTime: 'Feb 12, 2027 | 10:30 AM onwards',
      rules: [
        'Open to all college students with a valid College ID card.',
        'Problem theme and layout requirements will be revealed on the spot.',
        'Built using HTML, CSS, and JavaScript (or approved frameworks announced at briefing).',
        'Judging criteria: Responsiveness, UI Creativity, Clean Code, and Functionality.',
        'No pre-built templates or unauthorized AI-generated submissions allowed.'
      ],
      prizes: {
        first: 'Cash Prize + Trophy + Certificate',
        second: 'Cash Prize + Certificate',
        note: 'Participation certificate for all registered attendees.'
      }
    },
    {
      id: 'logical-arena',
      title: 'Logical Arena',
      category: 'Technical Event',
      iconType: 'svg',
      iconKey: 'logical',
      shortDesc: 'Conquer algorithmic problems, puzzles, and coding trials.',
      cardMeta: 'Individual / Team of 2  |  Code & Logic Survival',
      actionTag: '[ Enter Arena ]',
      status: '[ REGISTRATION OPEN ]',
      teamSize: 'Individual / Team of 2',
      venue: 'CSE Programming Lab',
      dateTime: 'Feb 12, 2027 | 10:30 AM onwards',
      rules: [
        'Open to all college students with a valid College ID card.',
        'Consists of logic puzzles, debugging rounds, and timed algorithmic coding.',
        'Supported languages: C, C++, Java, and Python.',
        'Rankings are decided by test cases passed and total submission time.',
        'Plagiarism or switching tabs during the test leads to disqualification.'
      ],
      prizes: {
        first: 'Cash Prize + Trophy + Certificate',
        second: 'Cash Prize + Certificate',
        note: 'Participation certificate for all registered attendees.'
      }
    }
  ],
  nonTechnical: [
    {
      id: 'non-tech-1',
      title: '[Event 1 – To Be Announced]',
      shortDesc: 'Secret event to be revealed soon!',
      actionTag: '[ Coming Soon ]',
      tba: true
    },
    {
      id: 'non-tech-2',
      title: '[Event 2 – To Be Announced]',
      shortDesc: 'Stay tuned for the reveal!',
      actionTag: '[ Coming Soon ]',
      tba: true
    },
    {
      id: 'non-tech-3',
      title: '[Event 3 – To Be Announced]',
      shortDesc: 'Prepare for the surprise challenge!',
      actionTag: '[ Coming Soon ]',
      tba: true
    }
  ]
};