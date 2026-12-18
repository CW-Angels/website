export const WEEK_TASKS = [
  {
    id: 'newsletters',
    shortLabel: 'Meeting notes & newsletters',
    label: 'Meeting notes & supporter newsletters',
    notebookId: 'newsletters',
    plainReality:
      'Turns rough, non-sensitive meeting bullets into a warm, ready-to-review community update—our flagship 1-hour First Win.',
    tryTonight:
      'Paste three rough notes from this week’s meeting (no private details) and draft a 150-word neighbor update.',
    workshopTopic: 'First Win: Notes to newsletter',
  },
  {
    id: 'grants',
    shortLabel: 'Grant research & drafts',
    label: 'Grant research & proposal drafts',
    notebookId: 'grants',
    plainReality:
      'Turns rough program notes and public outcomes into a structured first draft—while every number and claim stays in your hands.',
    tryTonight:
      'Paste five bullet points from a recent program win and ask for a 150-word community need statement.',
    workshopTopic: 'Grants & Fundraising playbook',
  },
  {
    id: 'volunteers',
    shortLabel: 'Volunteer shifts & reminders',
    label: 'Volunteer schedules & friendly reminders',
    notebookId: 'volunteers',
    plainReality:
      'Organizes public shift notes into clear arrival info and pre-event reminders so fewer spots fall through the cracks.',
    tryTonight:
      'Paste Saturday shift times and parking notes (no private phone numbers) and generate one clear shift reminder.',
    workshopTopic: 'Outreach playbook',
  },
  {
    id: 'website',
    shortLabel: 'Confusing web pages',
    label: 'Website copy & visitor clarity',
    notebookId: 'website',
    plainReality:
      'Helps lean teams rewrite cluttered service pages and event info in plain English so neighbors can find hours on a phone.',
    tryTonight:
      'Paste one jargon-heavy paragraph from your homepage and rewrite it at a clear 6th-grade reading level.',
    workshopTopic: 'Admin & Operations playbook',
  },
  {
    id: 'inbox',
    shortLabel: 'Repeated public questions',
    label: 'Repeated public FAQ replies',
    notebookId: 'volunteers',
    plainReality:
      'Builds a reusable reply library for the same ten public questions people ask every week about hours, drop-offs, and how to volunteer.',
    tryTonight:
      'List five public questions you answer every week and draft calm, reusable replies to keep in a shared doc.',
    workshopTopic: 'Outreach playbook',
  },
  {
    id: 'reports',
    shortLabel: 'Board summaries',
    label: 'Board & program summaries',
    notebookId: 'grants',
    plainReality:
      'Pulls scattered public monthly highlights into a tidy one-page pre-read so board meetings focus on decisions, not catching up.',
    tryTonight:
      'Drop three rough public milestone updates from team leads and shape them into a 4-bullet board pre-read.',
    workshopTopic: 'Grants & Fundraising playbook',
  },
  {
    id: 'meetings',
    shortLabel: 'Action item checklists',
    label: 'Meeting follow-ups & checklists',
    notebookId: 'newsletters',
    plainReality:
      'Distills messy post-meeting scratch notes into clear next steps with owners and dates before everyone forgets what was decided.',
    tryTonight:
      'Paste rough public planning notes from your last call and organize them into a table of action items.',
    workshopTopic: 'Marketing & Media playbook',
  },
  {
    id: 'social',
    shortLabel: 'Social media posts',
    label: 'Social media updates & event posts',
    notebookId: 'newsletters',
    plainReality:
      'Turns one public event update or program highlight into a week of plain-spoken posts you review before anything goes live.',
    tryTonight:
      'Paste one short public update from your newsletter and draft three community posts—one event invite, one thank-you, and one simple way to pitch in.',
    workshopTopic: 'Marketing & Media playbook',
  },
]

export const DEFAULT_SELECTED_TASKS = ['newsletters', 'grants', 'volunteers']

export const HELPER_CARDS = [
  {
    id: 'newsletters',
    num: '01',
    title: 'First Win: Meeting Notes to Newsletter Draft',
    category: 'Marketing & Media · Flagship First Win',
    summary:
      'Our signature Day-1 starter kit (~1 hour to set up, zero sensitive data). Turn messy meeting bullets into a warm supporter update you review and send yourself.',
    before: {
      label: 'Messy meeting notes',
      meta: 'RAW MEETING BULLETS · 3 NOTES',
      text: `Fixed the community bike shed roof after windstorm! Two high schoolers learned wheel truing on Saturday. Need 6 used kids helmets (sizes S/M) before May ride day. Still grateful to everyone who pitched in.`,
    },
    after: {
      label: 'Ready-to-review draft',
      meta: 'SUPPORTER NEWSLETTER · EXAMPLE',
      text: `Subject: A dry roof, new mechanics, and six small helmets

Neighbors,
Thanks to your support, our community bike shed has a sturdy dry roof again after last month’s wind—just in time for spring tune-ups. Even better, two local high schoolers spent Saturday learning how to true crooked bike wheels from scratch.

One small need before May Ride Day: if your family has outgrown small or medium kids’ helmets in safe condition, drop them by Tuesday evenings.`,
    },
    workflowSteps: [
      {
        label: 'Safe input',
        detail: 'You drop three public highlights into a separate, non-sensitive workspace folder.',
      },
      {
        label: 'Written playbook runs',
        detail: 'Your Marketing helper drafts a warm update with a clear subject line and one ask.',
      },
      {
        label: 'Nothing goes out without your OK',
        detail: 'You edit into your voice, cut anything stiff, and send it yourself to your list.',
      },
    ],
    starterPrompt: `Write a short, genuine monthly community update email (under 160 words) from these non-sensitive notes. Avoid corporate buzzwords, fake urgency, or dramatic hype—sound like a neighbor writing to neighbors.\n\nThis month’s public highlights:\n- [Story or milestone 1]\n- [Story or milestone 2]\n- [One small, optional way neighbors can help]`,
    privacyNote:
      'Sensitive work stays human work: never paste private donor lists, client details, or identifiable personal stories without permission.',
  },
  {
    id: 'grants',
    num: '02',
    title: 'Grant & Proposal First Drafts',
    category: 'Grants & Fundraising',
    summary:
      'Stop starting every foundation application from an empty cursor. Turn public program notes into a structured outline you verify and edit in your own voice.',
    before: {
      label: 'Messy starting notes',
      meta: 'RAW FIELD NOTES · 4 BULLETS',
      text: `After-school reading club — 34 kids Tuesdays/Thursdays at Lincoln branch library. Running out of phonics workbooks and snacks for 4pm. Two volunteer tutors retired in Nov. Need ~$4,500 for spring books, snacks, and printing flyers for families.`,
    },
    after: {
      label: 'Ready-to-review draft',
      meta: 'STRUCTURED GRANT REQUEST · EXAMPLE',
      text: `Project Summary: Our neighborhood reading club serves 34 elementary students twice weekly at the Lincoln branch library, pairing steady homework help with trusted local mentors.

Funding Need ($4,500): This request covers updated phonics workbooks, nutritious after-school snacks, and multilingual family flyers for the spring term—allowing our volunteer coordinators to welcome new tutors smoothly without reducing student seats.`,
    },
    workflowSteps: [
      {
        label: 'Safe input',
        detail: 'You gather public program facts and the funder’s question prompt.',
      },
      {
        label: 'Written playbook runs',
        detail: 'Your Grants helper shapes a plain-English first draft matching the word limit.',
      },
      {
        label: 'Nothing goes out without your OK',
        detail: 'You verify every number, add local context, and finalize in your own voice.',
      },
    ],
    starterPrompt: `I lead a small community nonprofit called [Organization Name]. Turn these public program notes into a clear, warm 150-word grant narrative answering "[Paste Funder Question]". Keep the tone grounded and never invent numbers or claims I did not include.\n\nNotes:\n- [Program detail and community served]\n- [Specific amount needed and what it covers]\n- [Why this matters right now]`,
    privacyNote:
      'Sensitive work stays human work: use aggregate counts only—never paste student, client, or donor personal records into AI tools.',
  },
  {
    id: 'volunteers',
    num: '03',
    title: 'Volunteer Shifts & Friendly Reminders',
    category: 'Outreach',
    summary:
      'Keep weekend shifts clear and welcoming without rewriting five versions of the same logistics note every Thursday night.',
    before: {
      label: 'Messy starting notes',
      meta: 'LOGISTICS FRAGMENTS',
      text: `Saturday pantry setup 7:30am side door. Distribution 9-12 needs 1 more greeter, tell folks wear closed shoes + park on Oak St not the clinic lot! Coffee is inside breakroom. Rain plan: move crates into bay 2.`,
    },
    after: {
      label: 'Ready-to-review draft',
      meta: 'SHIFT BRIEFING EMAIL · EXAMPLE',
      text: `Subject: Saturday Pantry Shift Info (Arrival & Parking)

Hi team — thank you for pitching in this Saturday!
• Setup crew (7:30 AM): Meet at the side loading door.
• Pantry shift (9:00 AM–12:00 PM): Still room for one greeter if you know a friend.
• Quick notes: Please wear closed-toe shoes and park on Oak Street (keep the clinic lot open). Coffee is waiting in the breakroom—and if it rains, we’ll stage crates inside Bay 2.`,
    },
    workflowSteps: [
      {
        label: 'Safe input',
        detail: 'You jot down public shift times, parking notes, and weather backups.',
      },
      {
        label: 'Written playbook runs',
        detail: 'Your Outreach helper formats a scannable shift briefing plus a short reminder.',
      },
      {
        label: 'Nothing goes out without your OK',
        detail: 'You double-check times and send it yourself using your usual email or text tool.',
      },
    ],
    starterPrompt: `Turn these public shift logistics into a warm, scannable reminder email for Saturday volunteers. Keep it under 120 words, include arrival time, parking rules, and a friendly thank-you. Do not add any details I didn’t list.\n\nNotes:\n- [Event date, times, and location]\n- [What to wear or bring]\n- [Any parking or backup details]`,
    privacyNote:
      'Sensitive work stays human work: remove phone numbers, home addresses, and private volunteer rosters before drafting.',
  },
  {
    id: 'website',
    num: '04',
    title: 'Clearer Service Pages & Public Info',
    category: 'Admin & Operations',
    summary:
      'Help a tired neighbor or potential funder immediately understand who you serve, when you are open, and what button to tap on a phone.',
    before: {
      label: 'Messy starting notes',
      meta: 'OUTDATED 2019 HOMEPAGE COPY',
      text: `Welcome to Oakwood Community Resource Alliance Inc. Founded in 2014 to holistically empower socio-economic resilience across regional stakeholder ecosystems through multi-modal community outreach initiatives. Click here for PDF.`,
    },
    after: {
      label: 'Ready-to-review draft',
      meta: 'PLAIN-ENGLISH HOMEPAGE · EXAMPLE',
      text: `Headline: Free weekly groceries and utility navigation for Oakwood families.

How to visit: Open Wednesdays 3–6 PM and Saturdays 9 AM–1 PM at 4th & Cedar (yellow awning). No paperwork required on your first visit.

Two clear buttons: [See What to Bring] · [Volunteer a Saturday Shift]`,
    },
    workflowSteps: [
      {
        label: 'Safe input',
        detail: 'You paste public jargon-heavy text from an old webpage or flyer.',
      },
      {
        label: 'Written playbook runs',
        detail: 'Your Admin helper rewrites it in clear plain English with hours and next steps.',
      },
      {
        label: 'Nothing goes out without your OK',
        detail: 'You verify open hours and accessibility details before updating your page.',
      },
    ],
    starterPrompt: `Rewrite this outdated nonprofit webpage text so a first-time visitor on a mobile phone immediately understands what we do, who we serve, when we’re open, and what single button to click next. Remove all jargon.\n\nCurrent text:\n[Paste old website paragraph]\n\nReal details to include:\n- [Hours and neighborhood/location]\n- [What someone should do first]`,
    privacyNote:
      'Sensitive work stays human work: review all public hours, phone numbers, and intake steps yourself before publishing.',
  },
]
