export type Designation =
  | 'President'
  | 'Vice-President'
  | 'Secretary'
  | 'Assistant Secretary'
  | 'Treasurer'
  | 'Assistant Treasurer'
  | 'Co-ordinator'
  | 'Joint Co-ordinator'
  | 'Advisor'
  | 'Member';

export interface Member {
  id: string;
  order: number;
  name: string;
  designation: Designation;
  photoUrl?: string;
  membershipId?: string;
  joinedYear?: string;
  isVerifiedExecutive: boolean;
}

export type ActivityCategory =
  | 'Community Development'
  | 'Sports Activities'
  | 'Social Welfare'
  | 'Cultural Events'
  | 'Education & Awareness'
  | 'Rights & Justice';

export interface ActivityItem {
  id: string;
  title: string;
  category: ActivityCategory;
  summary: string;
  dateLabel: string;
  location: string;
  isDemoContent: boolean;
}

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Announcement';

export interface NewsEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  status: EventStatus;
  category: string;
  registrationLink?: string;
  isDemoContent: boolean;
}

export type GalleryCategory =
  | 'Community Development'
  | 'Sports Activities'
  | 'Social Welfare'
  | 'Cultural Events'
  | 'Meetings & Conferences'
  | 'Awareness Programmes';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  type: 'image' | 'video';
  mediaUrl?: string;
  themeColor: string;
  isDemoContent: boolean;
}

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface MembershipApplication {
  id: string;
  fullName: string;
  guardianName?: string;
  dateOfBirth: string;
  gender?: string;
  mobile: string;
  email: string;
  address: string;
  village: string;
  district: string;
  state: string;
  occupation: string;
  interests: string[];
  reason: string;
  consentGiven: boolean;
  status: ApplicationStatus;
  assignedMemberId?: string;
  submittedAt: string;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Reviewed';
}

export interface SiteSettings {
  organisationName: string;
  tagline: string;
  establishmentDate: string;
  registrationNumber: string;
  addressLines: string[];
  email: string;
  phone: string;
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  aboutIntro: string;
  heroHeading: string;
  heroSubheading: string;
}
