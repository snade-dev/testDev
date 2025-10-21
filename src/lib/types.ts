

export type UserRole = 'student' | 'teacher' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  points: number;
  createdAt: string;
};

export type LeaderboardUser = {
  rank: number;
  id: string;
  name: string;
  avatarUrl: string;
  points: number;
};

export type Badge = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

export type Quiz = {
    id: string;
    title: string;
    subject: string;
    description: string;
    questionCount: number;
    thumbnailUrl: string;
    imageHint: string;
};

export type Game = {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    imageHint: string;
};

export type Chapter = {
    id: string;
    title: string;
    content: string;
    videoUrl?: string;
};

export type Course = {
    id: string;
    title: string;
    description: string; // This will act as the course introduction
    author: string;
    type: 'Texte' | 'Vidéo' | 'Quiz' | 'Mixte';
    createdAt: string;
    chapters: Chapter[];
};

