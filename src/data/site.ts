/*
  ============================================================
  ALL SITE CONTENT LIVES HERE.
  Edit text, links, and images in this file only — every
  section of the site reads from these objects.
  Images live in /public/images — drop a new file there and
  reference it as "/images/your-file.jpg".
  ============================================================
*/

export type Pop = 'yellow' | 'blue' | 'pink' | 'mint' | 'lilac' | 'peach'

export const profile = {
  name: 'Ali Arabi',
  kicker: 'ALI ARABI · PORTFOLIO',
  roles: [
    'Machine Learning Engineer',
    'Software Engineer',
    'UI/UX Designer',
    'Microsoft Ambassador',
    'Founder of Microsoft Student Club — SCU',
  ],
  tagline: "I aim to develop innovative technological solutions that help improve people's lives.",
  portrait: '/images/portrait.jpg',
  portraitAlt: 'Ali Arabi smiling in front of a bright yellow background',
  stamp: 'Founder · MSC SCU',
  stickers: ['Best Speaker 2024', 'Microsoft Ambassador'],
  primaryLink: 'https://linktr.ee/AliArabi55',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Community', href: '#community' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

export const highlights = [
  { value: '7,000+', label: 'students impacted through events & workshops' },
  { value: '500+', label: 'active members in Microsoft Student Club' },
  { value: '18', label: 'universities — won Best Research' },
  { value: '95', label: 'teams competed against in my first CTF' },
]

export const about = {
  vision:
    'Become a pioneering leader in artificial intelligence, using AI capabilities to solve human challenges.',
  education: {
    degree: 'Computer Science (CS)',
    school: 'Faculty of Science, Suez Canal University',
  },
  expertise: [
    { title: 'Machine Learning Engineer', years: 2 },
    { title: 'Software Engineer', years: 3 },
    { title: 'UI/UX Designer', years: 3 },
  ],
  values: [
    { title: 'Goal', text: 'Develop innovative technological solutions.', pop: 'yellow' as Pop },
    { title: 'Impact', text: 'Positive impact on society and pushing technological boundaries.', pop: 'blue' as Pop },
    { title: 'Commitment', text: 'Continuous learning and skill development.', pop: 'mint' as Pop },
    { title: 'Collaboration', text: 'Inspiring teams to achieve new visions.', pop: 'pink' as Pop },
  ],
  leadership: [
    'Official spokesperson for the CS Department',
    'Community Leader in CS for 3 years',
    'Microsoft Ambassador',
    'Founder of Microsoft Student Club — SCU',
    'Best Speaker and Presenter among 18 Egyptian universities in 2024',
  ],
  photo: '/images/microsoft-sign.jpg',
  photoAlt: 'Ali Arabi taking a selfie next to the Microsoft sign',
}

export const skills = {
  soft: [
    'Leadership',
    'Effective Communication',
    'Public Speaking',
    'Teamwork',
    'Time Management',
    'Problem Solving',
    'Critical Thinking',
    'Innovation',
    'Storytelling',
    'Negotiation',
    'Persuasion',
  ],
  technical: [
    { group: 'Programming Concepts', items: ['Problem Solving', 'OOP', 'Data Structures', 'Algorithms'] },
    { group: 'Languages', items: ['Python', 'C++', 'C#', 'SQL'] },
    { group: 'Machine Learning', items: ['TensorFlow', 'Keras'] },
    { group: 'Web Development', items: ['Python', 'Flask', 'HTML', 'CSS'] },
    { group: 'Game Development', items: ['Unity', 'Mixamo'] },
    { group: 'UI/UX Design', items: ['Figma'] },
    { group: 'Database', items: ['SQL'] },
  ],
  learning: [
    { group: 'Machine Learning', items: ['PyTorch'] },
    { group: 'Mobile', items: ['Dart', 'Flutter', 'Firebase'] },
    { group: 'Web', items: ['JavaScript', 'React'] },
    { group: 'Database', items: ['MySQL'] },
  ],
}

export const community = {
  intro: 'I help students grow their technical and personal skills — 100 passionate students across 15+ teams.',
  memberships: [
    'Microsoft Ambassador',
    'Founder of Microsoft Student Club — SCU',
    'Public Relations Member at ICPC',
    'Public Relations Member at IEEE',
    'Media Member at IEEE',
    'Public Relations Member at Rally Egypt',
    'Public Relations Member at Greenish',
  ],
  clubLink: 'https://www.linkedin.com/company/98931533/',
  photos: [
    { src: '/images/community-group.jpg', alt: 'Large group photo of the student club outdoors' },
    { src: '/images/msc-frame.jpg', alt: 'Ali holding a Microsoft Student Club photo frame' },
  ],
  talks: [
    {
      title: 'Explore Your Future in Computer Science',
      text: 'Created an introductory video about the Computer Science Department at the Faculty of Science.',
      tag: 'YouTube Video',
      image: '/images/cs-video.jpg',
      link: 'https://www.youtube.com/watch?v=g-JV0LDrp-U&t=329s',
    },
    {
      title: 'How you can build AI Startups with Microsoft Azure AI Services',
      text: 'A session for students on turning ideas into AI products with Azure.',
      tag: 'Talk',
      image: '/images/azure-talk.jpg',
      link: '',
    },
    {
      title: 'The fields of work of Computer Science',
      text: 'I assist students in discovering various computer science specializations and fields.',
      tag: 'Talk',
      image: '/images/speaking.jpg',
      link: '',
    },
  ],
}

export const achievements = {
  link: 'https://www.linkedin.com/posts/aliarabi55_growabrwithabrali-microsoftlearn-microsoft-activity-7338262766933151745-gCRw',
  items: [
    {
      title: 'Golden Member in IEEE',
      text: 'Recognized as a Golden Member for March and April.',
      image: '/images/ieee-golden.jpg',
      pop: 'yellow' as Pop,
    },
    {
      title: 'Best Speaker & Presenter — IEEE PR',
      text: 'Awarded best speaker and presenter in the Public Relations committee.',
      image: '/images/ieee-speaker.jpg',
      pop: 'blue' as Pop,
    },
    {
      title: 'Top Microsoft Ambassador in Hosting Events',
      text: '417+ attendees in April and 100+ attendees in May.',
      image: '/images/ambassador.jpg',
      pop: 'mint' as Pop,
    },
    {
      title: 'Built Microsoft Student Club from scratch',
      text: '500+ active members and 7,000+ students impacted through events and workshops.',
      image: '/images/events-hosting.jpg',
      pop: 'pink' as Pop,
    },
  ],
}

export const research = {
  title: 'Chest Check',
  subtitle: 'The Power of Artificial Intelligence (AI) in Classifying Chest X-rays',
  goal: 'My goal was to utilize the capabilities of artificial intelligence to save human lives, by employing AI in classifying chest X-rays to avoid human error or misdiagnosis.',
  story:
    'An inspiring journey with my colleagues Yara and Rodan, under the supervision of Dr. Israa Ahmed. Our project aims to save lives and improve medical diagnosis processes using artificial intelligence.',
  awards: [
    'Best Research at the conference with participation from 18 universities, organized by Suez Canal University',
    'Best Oral Presentation in the Engineering sector — Science, Engineering, Computers, and Sino-Egyptian faculties',
    'Best Speaker and Presenter at the same conference',
    'Third place at the Seventh Research Conference at the Faculty of Science',
  ],
  context: 'Over 70 oral presentations across 4 sectors: Medical, Engineering, Basic Sciences, and Humanitarian.',
  quote: 'Teamwork creates achievements, especially when its goal is to save human lives.',
  photos: [
    { src: '/images/research-talk.jpg', alt: 'Ali presenting the chest X-ray classification model' },
    { src: '/images/research-plaque.jpg', alt: 'Best research award plaque, 2024' },
    { src: '/images/research-award.jpg', alt: 'The research team receiving their award certificate' },
    { src: '/images/research-team.jpg', alt: 'Ali and teammates holding a first place award outdoors' },
  ],
}

export const projects = [
  {
    title: 'Chest Check',
    text: 'The power of AI in classifying chest X-rays.',
    role: 'AI Classification Model & UI/UX (Leader)',
    image: '/images/first-place.jpg',
    tags: ['AI', 'Healthcare', 'UI/UX'],
  },
  {
    title: 'Mediator',
    text: "A system that records the patient's medical history and prevents medication conflicts.",
    role: 'UI/UX Designer (Leader)',
    image: '/images/mediator.jpg',
    tags: ['Healthcare', 'UI/UX'],
  },
  {
    title: 'CV.ai',
    text: 'System analysis project: a job search website with AI-powered CV analysis.',
    role: 'Documentation of Diagrams (Leader)',
    image: '/images/cvai.jpg',
    tags: ['AI', 'System Analysis'],
  },
  {
    title: 'Operating Systems',
    text: 'Explaining priority scheduling algorithms in operating systems.',
    role: 'Find a problem that can be solved with this algorithm (Leader)',
    image: '/images/os-team.jpg',
    tags: ['OS', 'Algorithms'],
  },
  {
    title: 'Stages of Windows Development',
    text: 'I led a team of 16 people to explain all stages of Windows development.',
    role: 'Pros and cons of Windows 7 (Leader)',
    image: '/images/windows-team.jpg',
    tags: ['Leadership', 'Research'],
  },
]

export const events = [
  { title: 'Meeting the Minister of ICT', text: 'Talking with Prof. Dr. Amr Talaat — a truly insightful and motivating experience.', image: '/images/minister.jpg' },
  { title: 'Officially invited to Microsoft Egypt', text: 'Expanding my network and embracing new horizons in AI and Data Science.', image: '/images/microsoft-egypt.jpg' },
  { title: 'AI Startups Competition', text: 'Microsoft AI Startups winners with the club.', image: '/images/ai-startups.jpg' },
  { title: 'Tech Shift Sprints', text: 'Connecting with the tech industry at Tech Shift.', image: '/images/techshift.jpg' },
  { title: 'Orientation Event', text: 'Welcoming new students to the community.', image: '/images/orientation.jpg' },
  { title: 'Orientation Day', text: 'A full hall of curious new members.', image: '/images/orientation-crowd.jpg' },
  { title: 'AI Startups — Sessions', text: 'Hands-on sessions during the competition.', image: '/images/ai-startups-2.jpg' },
  { title: 'First Place Award', text: 'Receiving the first place award with the team and faculty.', image: '/images/award-group.jpg' },
  { title: 'Club Night Meetup', text: 'Microsoft Student Club members together after an evening event.', image: '/images/msc-outdoor.jpg' },
  { title: 'Workshop Discussions', text: 'Teams presenting and discussing ideas with mentors.', image: '/images/session-talk.jpg' },
  { title: 'Packed Lecture Hall', text: 'A full hall for one of the club sessions with Sprints and GitHub.', image: '/images/hall-crowd.jpg' },
  { title: 'Visit to ITI', text: 'Visiting the Information Technology Institute with the team.', image: '/images/iti-visit.jpg' },
  { title: 'Community Gathering', text: 'The whole community in one frame.', image: '/images/msc-gathering.jpg' },
  { title: 'Certificates Day', text: 'Celebrating participants as they receive their certificates.', image: '/images/certificates.jpg' },
  { title: 'Research Conference', text: 'Presenting the project to the judges at the conference.', image: '/images/conference-hall.jpg' },
  { title: 'Demo for the Jury', text: 'Walking professors through a live demo of the system.', image: '/images/conference-audience.jpg' },
  { title: 'On Stage', text: 'Speaking to students at a university event.', image: '/images/conference-speaker.jpg' },
]

export const ctf = {
  title: 'First CTF Experience at the ZINAD IT Competition',
  text: 'I led my team in the CTF competition organized by Zinad Company and the Information Technology Institute (ITI) on March 9th, 2024 — competing against 95 teams. We showcased our problem-solving skills in information security and tackled various challenges collaboratively.',
  image: '/images/ctf.jpg',
  link: 'https://www.linkedin.com/company/zinad-security-and-software-services/',
}

export const karate = {
  title: 'Karate Player',
  results: [
    { place: '1st', text: 'Republic Champion', year: '2018, 2021' },
    { place: '2nd', text: 'Republic Runner-Up', year: '2019, 2022' },
    { place: '3rd', text: 'Republic Schools Championship', year: '2020' },
    { place: '3rd', text: 'Corporate Championship', year: '2022' },
    { place: '3rd', text: 'Youth League (70+ teams)', year: '' },
    { place: '5th', text: 'Junior League (150+ teams)', year: '' },
  ],
  photos: [
    { src: '/images/karate-portrait.jpg', alt: 'Ali in a karate uniform with a blue belt' },
    { src: '/images/karate-trophy.jpg', alt: 'Ali holding a trophy and medal' },
    { src: '/images/karate-medals.jpg', alt: 'Collection of karate medals and certificates' },
  ],
}

export const contact = {
  headline: 'Contact me now',
  text: "Have an idea, an event, or a project? Let's build something that improves people's lives.",
  socials: [
    { label: 'All links', href: 'https://linktr.ee/AliArabi55' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aliarabi55' },
    { label: 'GitHub', href: 'https://github.com/AliArabi55' },
  ],
}
