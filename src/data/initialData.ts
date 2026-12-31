import {
  ActivityItem,
  GalleryItem,
  Member,
  NewsEvent,
  SiteSettings,
} from '../types';

export const INITIAL_SETTINGS: SiteSettings = {
  organisationName: 'JOHARDISUM DEVELOPMENT OF ODISHA',
  tagline: 'United for Society. Committed to Development. Standing for Justice.',
  establishmentDate: 'To be updated by organisation admin',
  registrationNumber: 'Not yet published',
  addressLines: [
    'Surya Market Complex, Gobarghati',
    'At/PO: Gobarghati, Via: Danagadi',
    'District: Jajpur, Odisha – 755026, India',
  ],
  email: '',
  phone: '',
  whatsappNumber: '',
  facebookUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
  heroHeading: 'Together for a Better Society. United for a Better Odisha.',
  heroSubheading:
    "JOHARDISUM DEVELOPMENT OF ODISHA is committed to empowering communities, promoting sports and education, protecting people's rights and creating meaningful opportunities for social development.",
  aboutIntro:
    'JOHARDISUM DEVELOPMENT OF ODISHA is a community-oriented Society cum Club dedicated to the overall development of society. We believe that meaningful social change begins with unity, awareness, education and collective action.',
};

export const INITIAL_MEMBERS: Member[] = [
  { id: 'exec-1', order: 1, name: 'Jagadish Hessa', designation: 'President', isVerifiedExecutive: true },
  { id: 'exec-2', order: 2, name: 'Nandi Kerai', designation: 'Vice-President', isVerifiedExecutive: true },
  { id: 'exec-3', order: 3, name: 'Dinabandhu Hembrom', designation: 'Secretary', isVerifiedExecutive: true },
  { id: 'exec-4', order: 4, name: 'Sarat Jaris', designation: 'Assistant Secretary', isVerifiedExecutive: true },
  { id: 'exec-5', order: 5, name: 'Kalicharan Purty', designation: 'Treasurer', isVerifiedExecutive: true },
  { id: 'exec-6', order: 6, name: 'Laba Gagrai', designation: 'Assistant Treasurer', isVerifiedExecutive: true },
  { id: 'exec-7', order: 7, name: 'Rauf Mundla', designation: 'Co-ordinator', isVerifiedExecutive: true },
  { id: 'exec-8', order: 8, name: 'Raghun Hembrom', designation: 'Joint Co-ordinator', isVerifiedExecutive: true },
  { id: 'exec-9', order: 9, name: 'Chaitanya Munda', designation: 'Advisor', isVerifiedExecutive: true },
  { id: 'exec-10', order: 10, name: 'Sitaram Pingua', designation: 'Advisor', isVerifiedExecutive: true },
  { id: 'exec-11', order: 11, name: 'Kisan Samad', designation: 'Advisor', isVerifiedExecutive: true },
  { id: 'exec-12', order: 12, name: 'Sundar Kumar Tiyu', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-13', order: 13, name: 'Turi Laguri', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-14', order: 14, name: 'Deben Munda', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-15', order: 15, name: 'Budhram Purty', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-16', order: 16, name: 'Trinath Purty', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-17', order: 17, name: 'Matei Alda', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-18', order: 18, name: 'Jatin Hembrom', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-19', order: 19, name: 'Dubulia Banara', designation: 'Member', isVerifiedExecutive: true },
  { id: 'exec-20', order: 20, name: 'Matei Jamuda', designation: 'Member', isVerifiedExecutive: true },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Gobarghati Community Dialogue & Local Development Meet',
    category: 'Community Development',
    summary:
      'Sample demonstration activity: Neighbourhood consultations bringing villagers together to identify local infrastructure, sanitation, and civic priorities.',
    dateLabel: 'Demonstration Sample',
    location: 'Gobarghati, Danagadi, Jajpur',
    isDemoContent: true,
  },
  {
    id: 'act-2',
    title: 'Danagadi Youth Football & Athletics Meet',
    category: 'Sports Activities',
    summary:
      'Sample demonstration activity: Grassroots football and track competitions encouraging physical fitness, teamwork, and local sporting talent.',
    dateLabel: 'Demonstration Sample',
    location: 'Danagadi Block Grounds, Jajpur',
    isDemoContent: true,
  },
  {
    id: 'act-3',
    title: 'Voluntary Blood Donation & Health Awareness Camp',
    category: 'Social Welfare',
    summary:
      'Sample demonstration activity: Preventive health check-ups, hygiene awareness, and community blood donation drive supporting local families.',
    dateLabel: 'Demonstration Sample',
    location: 'Surya Market Complex, Gobarghati',
    isDemoContent: true,
  },
  {
    id: 'act-4',
    title: 'Constitutional Rights & Public Welfare Scheme Guidance Desk',
    category: 'Rights & Justice',
    summary:
      'Sample demonstration activity: Informational sessions helping citizens understand fundamental rights, lawful grievance channels, and government welfare schemes.',
    dateLabel: 'Demonstration Sample',
    location: 'Gobarghati Community Hall',
    isDemoContent: true,
  },
  {
    id: 'act-5',
    title: 'Student Career & Digital Literacy Workshop',
    category: 'Education & Awareness',
    summary:
      'Sample demonstration activity: Interactive orientation for school and college students on study pathways, scholarships, and basic digital skills.',
    dateLabel: 'Demonstration Sample',
    location: 'Gobarghati, Jajpur',
    isDemoContent: true,
  },
  {
    id: 'act-6',
    title: 'Odisha Heritage & Traditional Folk Celebration',
    category: 'Cultural Events',
    summary:
      'Sample demonstration activity: Celebrating local folk music, dance, and indigenous heritage to pass cultural pride to younger generations.',
    dateLabel: 'Demonstration Sample',
    location: 'Gobarghati, Jajpur',
    isDemoContent: true,
  },
];

export const INITIAL_EVENTS: NewsEvent[] = [
  {
    id: 'evt-1',
    title: 'Executive Committee Community Review Meeting',
    description:
      'Demonstration announcement: Quarterly planning session for upcoming social welfare drives, youth sports calendars, and public awareness programmes.',
    date: 'Upcoming — Date to be announced',
    location: 'Surya Market Complex, Gobarghati',
    status: 'Announcement',
    category: 'Community Meeting',
    isDemoContent: true,
  },
  {
    id: 'evt-2',
    title: 'Inter-Village Football & Cricket Tournament',
    description:
      'Demonstration event: Annual community sports tournament inviting youth teams from Gobarghati, Danagadi, and neighbouring panchayats in Jajpur.',
    date: 'Upcoming — Schedule to be published',
    location: 'Danagadi Sports Ground, Jajpur',
    status: 'Upcoming',
    category: 'Sports Tournament',
    isDemoContent: true,
  },
  {
    id: 'evt-3',
    title: 'Awareness Drive on Fundamental Rights & Welfare Access',
    description:
      'Demonstration event: Community workshop guiding families on documentation, public service access, and lawful grievance redressal mechanisms.',
    date: 'Upcoming — Schedule to be published',
    location: 'Gobarghati, Jajpur',
    status: 'Upcoming',
    category: 'Rights & Awareness',
    isDemoContent: true,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Community Planning Circle',
    category: 'Community Development',
    caption: 'Sample visual: Grassroots community dialogue and local development planning.',
    type: 'image',
    mediaUrl: './images/community-meeting.jpg',
    themeColor: 'emerald',
    isDemoContent: true,
  },
  {
    id: 'gal-2',
    title: 'Youth Running & Football Meet',
    category: 'Sports Activities',
    caption: 'Sample visual: Youth athletes running and playing football in rural Odisha.',
    type: 'image',
    mediaUrl: './images/sports-running-football.jpg',
    themeColor: 'orange',
    isDemoContent: true,
  },
  {
    id: 'gal-3',
    title: 'Green Odisha & Welfare Outreach',
    category: 'Social Welfare',
    caption: 'Sample visual: Environmental plantation and family welfare outreach.',
    type: 'image',
    mediaUrl: './images/social-welfare-nature.jpg',
    themeColor: 'amber',
    isDemoContent: true,
  },
  {
    id: 'gal-4',
    title: 'Odisha Cultural Showcase',
    category: 'Cultural Events',
    caption: 'Sample visual: Traditional folk music, lamps, and community celebration.',
    type: 'image',
    mediaUrl: './images/culture-odisha-heritage.jpg',
    themeColor: 'rose',
    isDemoContent: true,
  },
  {
    id: 'gal-5',
    title: 'Executive Committee & Village Dialogue',
    category: 'Meetings & Conferences',
    caption: 'Sample visual: Community leadership and village coordination meeting.',
    type: 'image',
    mediaUrl: './images/community-meeting.jpg',
    themeColor: 'slate',
    isDemoContent: true,
  },
  {
    id: 'gal-6',
    title: 'Morning Community Walk & Awareness',
    category: 'Awareness Programmes',
    caption: 'Sample visual: Community solidarity and awareness walk in lush green nature.',
    type: 'image',
    mediaUrl: './images/hero-nature-community.jpg',
    themeColor: 'teal',
    isDemoContent: true,
  },
  {
    id: 'gal-vid-1',
    title: 'Community Sports Highlights (Sample Slot)',
    category: 'Sports Activities',
    caption: 'Placeholder video slot: Add YouTube or video links through the Admin Dashboard.',
    type: 'video',
    themeColor: 'orange',
    isDemoContent: true,
  },
  {
    id: 'gal-vid-2',
    title: 'Social Welfare & Awareness Overview (Sample Slot)',
    category: 'Awareness Programmes',
    caption: 'Placeholder video slot: Add documentary or event highlight videos.',
    type: 'video',
    themeColor: 'emerald',
    isDemoContent: true,
  },
];
