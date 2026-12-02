import { ProjectItem, ResumeData, SocialLinkItem } from '../types';

export const DEFAULT_EMAIL = 'rohandhungel74@gmail.com';

export const DEFAULT_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    subtitle: 'Source code, tsnGPT & FreeCAD repositories',
    handle: 'LLight616',
    url: 'https://github.com/LLight616',
    platform: 'github',
  },
  {
    id: 'instagram-youth-circle',
    label: 'Instagram — Youth Circle',
    subtitle: 'Global student workshops, webinars & advocacy campaigns',
    handle: '@_youthcircle_',
    url: 'https://www.instagram.com/_youthcircle_/',
    platform: 'instagram-org',
  },
  {
    id: 'instagram-personal',
    label: 'Instagram — Personal',
    subtitle: 'Personal updates & creative life',
    handle: '@imrohan_616',
    url: 'https://www.instagram.com/imrohan_616/',
    platform: 'instagram-personal',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    subtitle: 'Leadership, research & collaborations',
    handle: 'rohan-dhungel',
    url: 'https://www.linkedin.com/in/rohan-dhungel-b32aaa284/',
    platform: 'linkedin',
  },
];

export const PROFESSIONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'freecad-portfolio',
    title: 'FreeCAD 3D CAD Portfolio',
    category: 'Engineering',
    timeframe: 'Parametric Mechanical Design',
    summary:
      'Parametric 3D CAD modeling and mechanical part assemblies in FreeCAD—enclosures, articulated hinges, snap-fit clips, and rotary hardware exported in .STEP, .STL, and .FCStd.',
    specs: [
      { label: 'Toolchain', value: 'FreeCAD PartDesign' },
      { label: 'Exports', value: '.STEP · .STL · .FCStd' },
    ],
    imageUrl: '/assets/aistudio/images_45576567.jfif',
    imageAlt:
      'FreeCAD technical 2D engineering drawing and 3D solid mechanical part assembly',
    externalLabel: 'View Repository',
    externalUrl: 'https://github.com/LLight616/Freecad-Protfolio',
  },
  {
    id: 'tsngpt',
    title: 'tsnGPT — LLM From Scratch',
    category: 'AI & ML',
    timeframe: 'Python & Pure NumPy',
    summary:
      'Building a GPT language model from scratch in Python and NumPy—implementing tokenization, causal multi-head self-attention, and backpropagation from first principles.',
    specs: [
      { label: 'Stack', value: 'Python · Pure NumPy' },
      { label: 'Architecture', value: 'Decoder-Only GPT' },
    ],
    imageUrl: '/assets/aistudio/images_bb94086b.png',
    imageAlt:
      'Transformer architecture diagram showing multi-head attention, feed-forward layers, and output probabilities',
    externalLabel: 'View on GitHub',
    externalUrl: 'https://github.com/LLight616/tsnGPT',
  },
  {
    id: 'mars-edl-paper',
    title: 'Mars Entry, Descent & Landing (EDL) Review Paper',
    category: 'Aerospace',
    timeframe: 'Independent Academic Review',
    summary:
      'Technical review examining mechanical and aerodynamic deceleration systems in thin atmospheres, comparing heritage aeroshell and supersonic parachute lineages with Mars 2020.',
    specs: [
      { label: 'Scope', value: 'Aero & Mech Deceleration' },
      { label: 'Focus', value: 'Thin Atmospheres' },
    ],
    imageUrl: '/src/assets/images/mars_edl_aeroshell_1796201698856.jpg',
    imageAlt:
      'Scientific illustration of Mars entry aeroshell heatshield and supersonic parachute',
    externalLabel: 'Request Paper',
  },
  {
    id: 'youth-circle',
    title: 'Youth Circle',
    category: 'Global Youth Network',
    timeframe: 'Co-Founder & Lead',
    summary:
      'Youth Circle is a global, student-led network I co-founded to turn young people into active drivers of solutions rather than just statistics; bringing students across continents together through workshops, webinars, and advocacy campaigns',
    specs: [
      { label: 'Handle', value: '@_youthcircle_' },
      { label: 'Reach', value: 'Cross-Border Workshops' },
    ],
    imageUrl: '/assets/aistudio/Youth_Circle_Logo_5530f657.png',
    imageAlt: 'Youth Circle logo — From awareness to action',
    externalLabel: 'Visit @_youthcircle_',
    externalUrl: 'https://www.instagram.com/_youthcircle_/',
    socialLinkId: 'instagram-youth-circle',
  },
  {
    id: 'policy-writing',
    title: 'Policy Writing & Research',
    category: 'Policy & Geopolitics',
    timeframe: 'Hamro Niti · Essays & Papers',
    summary:
      "Pursuing my passion as a critic of leaders and governments—as is the duty of every citizen—alongside analytical research on geopolitics, Nepal's foreign policy, and education policy.",
    specs: [
      { label: 'Publication', value: 'Hamro Niti' },
      { label: 'Focus', value: 'Geopolitics · Foreign & Education Policy' },
    ],
    externalLabel: 'Read Articles on Hamro Niti',
    externalUrl: 'https://hamroniti.com/author/rohan-dhungel/',
  },
];

export const DEFAULT_RESUME_DATA: ResumeData = {
  name: 'Rohan Dhungel',
  headline: 'Student Leader, Co-founder & Lead of Youth Circle, Public Speaker',
  location: 'Gatthaghar, Bhaktapur, Nepal',
  phone: '+977 9765142036',
  linkedinUrl: 'https://www.linkedin.com/in/rohan-dhungel-b32aaa284/',
  summary:
    '17-year-old student leader, Co-founder & Lead of Youth Circle, and public speaker. Experienced in organising international workshops, large-scale events, community campaigns, and policy-related research. Passionate about geopolitics, education policy, AI, and building collaborative youth networks across borders.',
  experience: [
    {
      id: 'exp-youth-circle',
      title: 'Co-founder & Lead | Youth Circle (Non-Profit)',
      meta: '2026 - Present',
      summary:
        "Co-founded and lead a youth non-profit focused on connecting young changemakers to address shared global challenges through collaboration. Organised an international online workshop on women's safety and period poverty with speakers from the UK, Oman, US and Montenegro, and participants from Nepal, India and Zambia. Partnered with The Olive Branch Project (supporting 400+ families in Palestine) and produced pre-workshop awareness content. Currently planning climate workshops in Bangkok, Dhaka and London focused on Nepal's recent floods.",
    },
    {
      id: 'exp-tedx',
      title: 'Lead Organiser | College TEDx Event (First Edition) — Islington College',
      meta: '2026',
      summary:
        "Led end-to-end organisation of the college's first TEDx event featuring 6 talks. Managed speakers, sponsors, logistics and resources under tight budget constraints; successfully delivered the event after last-minute adjustments and restructuring.",
    },
    {
      id: 'exp-club-president',
      title: 'Club President — Environment & Social Service Club — Islington College',
      meta: 'Islington College',
      summary:
        'Led a multi-organisation cleanup at Pashupatinath UNESCO World Heritage Site with CleanUp Nepal and Rotaract Paaila; managed 153 kg of waste. Organised a blood donation camp that collected 74 units and a fundraiser that raised Rs 16,000 worth of medicines for an orphanage. Founded the Environment Club; also served as Executive Lead of the Literary Art Club and Member of the Robotics Club.',
    },
    {
      id: 'exp-abhaya',
      title: 'Production Intern | Project Abhaya',
      meta: '2025',
      summary:
        'Drafted structured discussion prompts and audience-engagement questions for a live event. Led on-ground audience interaction by collecting and delivering audience bytes in real time. Conducted a street interview with the former Education Minister of Nepal.',
    },
    {
      id: 'exp-writer',
      title: 'Writer & Researcher | Geopolitics & Policy',
      meta: '2025 - Present',
      summary:
        "Authored multiple analytical articles on geopolitics and Nepal's foreign policy, examining the country's strategic position between regional powers. Currently working on a policy paper to be submitted to the Ministry of Education of Nepal.",
    },
  ],
  education: [
    {
      id: 'edu-alevels',
      degree: 'A Levels (Physics, Chemistry, Mathematics, EGP)',
      institution: 'Islington College, Kathmandu',
      period: '2025-2027',
      highlights:
        'Won Inter-class Best Debater; Organised inter-department debate competition and campus sustainability event.',
    },
    {
      id: 'edu-see',
      degree: 'Secondary Education Examination (SEE)',
      institution: 'Emmanuel English Boarding School',
      period: '2013-2025',
      highlights: '',
    },
  ],
  awards: [
    'MicUp 2026 - Regional Final Participant (Selected to represent Nepal)',
    'TEDx Lead Organiser Certificate - Islington College (2026)',
    'Certificate of Participation - Jade MUN (2025)',
    'Certificate of Participation - Youth Speak Forum (2025)',
    'Appreciation Certificate of Volunteering - Clean-up Event (2026)',
    'Certificate of Participation - Public Dialogue: Excluded by Design - Women, Power and Political Structure',
  ],
};
