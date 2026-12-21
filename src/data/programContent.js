export const NAV_LINKS = [
  { label: 'The Reality', href: '#the-reality' },
  { label: 'The Program', href: '#the-program' },
  { label: '5 Bonuses', href: '#five-bonuses' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'Guarantee', href: '#guarantee' },
];

export const CLINICAL_QUESTIONS = [
  {
    id: 1,
    question: 'Is this an abnormal finding?',
    accent: 'amber',
  },
  {
    id: 2,
    question: 'Am I missing something important?',
    accent: 'teal',
  },
  {
    id: 3,
    question: 'Should I ask another doctor for a second opinion?',
    accent: 'indigo',
  },
];

export const PROGRAM_PILLARS = [
  {
    id: 'modules',
    title: 'Structured Video Modules',
    description:
      'Step-by-step fetal ultrasound protocols, anomaly checklists, and systematic scanning frameworks.',
    iconName: 'film',
    rimClass: 'bg-gradient-to-br from-blue-400/85 via-blue-600/45 to-amber-400/60 shadow-lg shadow-blue-700/20',
    accentClass: 'bg-gradient-to-br from-[#0D56BA] to-[#073475] text-white',
  },
  {
    id: 'cases',
    title: 'Live Case Discussions',
    description:
      'Interactive real-world case reviews where unusual ultrasound findings are analyzed in depth.',
    iconName: 'messages',
    rimClass: 'bg-gradient-to-br from-amber-300 via-orange-400/75 to-rose-500/50 shadow-lg shadow-amber-500/20',
    accentClass: 'bg-gradient-to-br from-[#FFB324] via-[#F5880B] to-[#D96506] text-[#041533]',
  },
  {
    id: 'guidance',
    title: 'Direct Mentor Guidance',
    description:
      'Personal clarity when you encounter tricky cases and need an experienced perspective.',
    iconName: 'userCheck',
    rimClass: 'bg-gradient-to-br from-rose-400/85 via-fuchsia-600/50 to-amber-400/55 shadow-lg shadow-rose-700/20',
    accentClass: 'bg-gradient-to-br from-[#B8125E] to-[#7A0B4B] text-white',
  },
  {
    id: 'pace',
    title: 'Flexible Practice-Friendly Pace',
    description:
      'Designed for busy radiologists and sonologists balancing daily scan lists and family commitments.',
    iconName: 'clock',
    rimClass: 'bg-gradient-to-br from-blue-300/80 via-rose-400/40 to-amber-400/60 shadow-lg shadow-slate-900/18',
    accentClass: 'bg-gradient-to-br from-[#041A42] to-[#0B3B8C] text-amber-300',
  },
];

export const SPECIAL_BONUSES = [
  {
    number: 1,
    title: '[ADD BONUS NAME AND DETAILS]',
    description: '[Add bonus description here.]',
    isFeatured: false,
  },
  {
    number: 2,
    title: '[ADD BONUS NAME AND DETAILS]',
    description: '[Add bonus description here.]',
    isFeatured: false,
  },
  {
    number: 3,
    title: '[ADD BONUS NAME AND DETAILS]',
    description: '[Add bonus description here.]',
    isFeatured: false,
  },
  {
    number: 4,
    title: '[ADD BONUS NAME AND DETAILS]',
    description: '[Add bonus description here.]',
    isFeatured: false,
  },
  {
    number: 5,
    title: '[ADD BONUS NAME AND DETAILS]',
    description: '[Add bonus description here.]',
    isFeatured: true,
  },
];

export const ELIGIBILITY_DATA = {
  eligible: [
    'Sonologists who have at least 2 years of experience in doing basic obstetric ultrasound',
    'Who are PCPNDT registered',
    'Have an ultrasound machine with a transvaginal probe and colour Doppler, because the first-trimester and Doppler modules need both.',
    'Can dedicate at least 2–3 hours/week for one year',
    'Willing to share anonymised images for feedback',
  ],
  notEligible: [
    'Who do not have PCPNDT registration',
    'Do not have an ultrasound machine to practise',
    'Have less than 2 years of experience in fetal ultrasound',
  ],
  goodFit: [
    'Who are passionate learners',
    'Want to refine their skills and knowledge in fetal and maternal medicine',
    'Cannot leave their practice and home to attend in-person training programmes',
    'Practise in remote areas, with no access to continuous learning',
    'Want to learn from basics to advanced fetal medicine',
    'Are looking for a mentor who can guide them on practical points on a personal basis',
    'Who want someone to assess their work and be with them in their entire journey and even after that',
    'Open to honest feedback and a work audit, including on mistakes.',
    'Ready to invest in a personal, premium mentorship.',
  ],
  notGoodFit: [
    'Are doing multimodality work and cannot give at least 2 hours/week',
    'Do not have access to the internet',
    'Who want to learn non-obstetric ultrasound',
    'Looking for a degree or exam coaching',
    "Want recorded lectures only and won't submit their own images for feedback.",
  ],
};
