/**
 * Front-end mock data. Identity is email-based — there is no public discovery,
 * so every person here is an existing contact or a pending request.
 * Swap `photo` for real asset URLs when the API lands.
 */

export type Contact = {
  id: string;
  name: string;
  email: string;
  photo?: string;
  /** Fallback avatar tint when there is no photo. */
  tint?: string;
  online?: boolean;
  favorite?: boolean;
  organization?: string;
};

const photo = (n: number) => `https://i.pravatar.cc/300?img=${n}`;

export const me: Contact = {
  id: 'me',
  name: 'Bilal Ahmad',
  email: 'bilal.ahmad@example.com',
  photo: photo(12),
  organization: 'VerbaMeet',
};

export const contacts: Contact[] = [
  {
    id: 'ayesha',
    name: 'Ayesha Khan',
    email: 'ayesha.khan@example.com',
    photo: photo(45),
    online: true,
    favorite: true,
    organization: 'Design',
  },
  {
    id: 'usman',
    name: 'Usman Tariq',
    email: 'usman.tariq@example.com',
    photo: photo(52),
    online: true,
    favorite: true,
    organization: 'Engineering',
  },
  { id: 'arham', name: 'Arham Malik', email: 'arham.malik@example.com', tint: '#2F3A56', online: false },
  { id: 'bilal-a', name: 'Bilal Ahmad', email: 'bilal.ahmad@example.com', photo: photo(60), online: true },
  { id: 'fatima', name: 'Fatima Noor', email: 'fatima.noor@example.com', tint: '#6B4EA8', online: false },
  { id: 'zain', name: 'Zain Ali', email: 'zain.ali@example.com', tint: '#007AFF', online: true },
];

export const getContact = (id?: string): Contact =>
  contacts.find((c) => c.id === id) ?? contacts[0];

export type PendingRequest = {
  id: string;
  name: string;
  email: string;
  photo?: string;
  tint?: string;
};

export const pendingRequests: PendingRequest[] = [
  { id: 'ayesha-req', name: 'Ayesha Khan', email: 'ayesha.khan@example.com', photo: photo(45) },
];

export type Thread = {
  id: string;
  contactId?: string;
  title: string;
  photo?: string;
  tint?: string;
  online?: boolean;
  preview: string;
  time: string;
  unread: number;
  pinned: boolean;
  /** Drives the small glyph shown beside the preview. */
  kind?: 'text' | 'voice' | 'file';
  group?: boolean;
};

export const threads: Thread[] = [
  {
    id: 'ayesha',
    contactId: 'ayesha',
    title: 'Ayesha Khan',
    photo: photo(45),
    online: true,
    preview: 'Project discussion',
    time: '9:30 AM',
    unread: 2,
    pinned: true,
  },
  {
    id: 'usman',
    contactId: 'usman',
    title: 'Usman Tariq',
    photo: photo(52),
    online: true,
    preview: 'Design sync',
    time: 'Yesterday',
    unread: 1,
    pinned: true,
  },
  {
    id: 'arham',
    contactId: 'arham',
    title: 'Arham Malik',
    tint: '#2F3A56',
    online: true,
    preview: "Let's meet tomorrow 10am.",
    time: '9:10 AM',
    unread: 0,
    pinned: false,
  },
  {
    id: 'fatima',
    contactId: 'fatima',
    title: 'Fatima Noor',
    tint: '#6B4EA8',
    preview: 'Voice message',
    time: 'Mon',
    unread: 0,
    pinned: false,
    kind: 'voice',
  },
  {
    id: 'zain',
    contactId: 'zain',
    title: 'Zain Ali',
    tint: '#007AFF',
    online: true,
    preview: 'Thanks!',
    time: 'Sun',
    unread: 0,
    pinned: false,
  },
  {
    id: 'team-marketing',
    title: 'Team Marketing',
    tint: '#1D1D1F',
    preview: 'Bilal: Shared a file',
    time: 'Sat',
    unread: 0,
    pinned: false,
    kind: 'file',
    group: true,
  },
];

export type Message = {
  id: string;
  text: string;
  mine: boolean;
  time: string;
  read?: boolean;
  reaction?: string;
};

export const messages: Message[] = [
  { id: '1', text: 'Hi Bilal! 👋', mine: false, time: '9:20 AM' },
  { id: '2', text: 'Are we still on for the meeting tomorrow?', mine: false, time: '9:21 AM' },
  { id: '3', text: 'Yes, 10 AM works perfect for me.', mine: true, time: '9:21 AM', read: true },
  { id: '4', text: 'Great! Talk to you then.', mine: false, time: '9:22 AM', reaction: '👍' },
];

export type CallRecord = {
  id: string;
  contactId: string;
  direction: 'incoming' | 'outgoing' | 'missed';
  video: boolean;
  time: string;
};

export const callHistory: CallRecord[] = [
  { id: 'c1', contactId: 'ayesha', direction: 'incoming', video: true, time: 'Today, 9:24 AM' },
  { id: 'c2', contactId: 'usman', direction: 'outgoing', video: false, time: 'Today, 8:02 AM' },
  { id: 'c3', contactId: 'fatima', direction: 'missed', video: true, time: 'Yesterday, 6:41 PM' },
  { id: 'c4', contactId: 'arham', direction: 'outgoing', video: true, time: 'Yesterday, 2:15 PM' },
  { id: 'c5', contactId: 'zain', direction: 'incoming', video: false, time: 'Mon, 11:30 AM' },
];

export type ActivityItem = {
  id: string;
  kind: 'request' | 'meeting' | 'security' | 'missed';
  title: string;
  detail: string;
  time: string;
  unread?: boolean;
};

export const activity: ActivityItem[] = [
  {
    id: 'a1',
    kind: 'request',
    title: 'Contact request',
    detail: 'Ayesha Khan wants to connect with you',
    time: '9:30 AM',
    unread: true,
  },
  {
    id: 'a2',
    kind: 'meeting',
    title: 'Project Update Meeting',
    detail: 'Starts today at 9:00 AM · 4 participants',
    time: '8:45 AM',
    unread: true,
  },
  {
    id: 'a3',
    kind: 'missed',
    title: 'Missed call',
    detail: 'Fatima Noor tried to reach you',
    time: 'Yesterday',
  },
  {
    id: 'a4',
    kind: 'security',
    title: 'New sign-in',
    detail: 'Your account was signed in on a new device',
    time: 'Mon',
  },
];

export type Participant = {
  id: string;
  name: string;
  photo?: string;
  tint?: string;
  role?: 'Host' | 'Co-host';
  muted: boolean;
  cameraOff: boolean;
  you?: boolean;
};

export const meeting = {
  id: '7f2a-9b34-cd21',
  title: 'Project Update Meeting',
  startTime: 'Today, 9:00 AM',
  duration: '45 min',
  recordings: 1,
  elapsed: '22:14',
};

export const participants: Participant[] = [
  { id: 'me', name: 'Bilal Ahmad', photo: photo(12), role: 'Host', muted: false, cameraOff: false, you: true },
  { id: 'ayesha', name: 'Ayesha Khan', photo: photo(45), role: 'Co-host', muted: false, cameraOff: false },
  { id: 'usman', name: 'Usman Tariq', photo: photo(52), muted: true, cameraOff: false },
  { id: 'fatima', name: 'Fatima Noor', photo: photo(47), muted: false, cameraOff: false },
];
