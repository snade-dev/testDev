
import type { User, LeaderboardUser, Badge, Quiz, Game, Course, UserRole } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, BookOpen, BrainCircuit, Calendar, Flame, Target } from 'lucide-react';

const avatar1 = PlaceHolderImages.find(p => p.id === 'avatar-1');
const avatar2 = PlaceHolderImages.find(p => p.id === 'avatar-2');
const avatar3 = PlaceHolderImages.find(p => p.id === 'avatar-3');

export const mockUser: User = {
  id: 'user-123',
  name: 'Aïcha Traoré',
  email: 'aicha.traore@example.com',
  role: 'student',
  avatarUrl: avatar1?.imageUrl || '',
  points: 1250,
  createdAt: '2023-09-01T10:00:00Z',
};

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, id: 'user-123', name: 'Aïcha Traoré', avatarUrl: avatar1?.imageUrl || '', points: 1250 },
  { rank: 2, id: 'user-456', name: 'Moussa Diarra', avatarUrl: avatar2?.imageUrl || '', points: 1100 },
  { rank: 3, id: 'user-789', name: 'Fatoumata Coulibaly', avatarUrl: avatar3?.imageUrl || '', points: 950 },
  { rank: 4, id: 'user-101', name: 'Sidi Koné', avatarUrl: 'https://picsum.photos/seed/sidi/100/100', points: 800 },
  { rank: 5, id: 'user-112', name: 'Oumou Sangaré', avatarUrl: 'https://picsum.photos/seed/oumou/100/100', points: 720 },
];

export const mockBadges: Badge[] = [
    { id: 'badge-1', name: 'Apprenti Curieux', icon: BookOpen, description: 'A terminé 5 quiz' },
    { id: 'badge-2', name: 'Semaine Active', icon: Calendar, description: 'Connecté 7 jours de suite' },
    { id: 'badge-3', name: 'Expert en Histoire', icon: Award, description: 'Score parfait en histoire' },
    { id: 'badge-4', name: 'Maître des Maths', icon: Target, description: 'Score parfait en maths' },
    { id: 'badge-5', name: 'Série de Feu', icon: Flame, description: 'A terminé un quiz chaque jour pendant 3 jours' },
    { id: 'badge-6', name: 'Stratège', icon: BrainCircuit, description: 'A terminé un mini-jeu' },
];

const quizMath = PlaceHolderImages.find(p => p.id === 'quiz-math');
const quizHistory = PlaceHolderImages.find(p => p.id === 'quiz-history');
const quizScience = PlaceHolderImages.find(p => p.id === 'quiz-science');
const gameGeo = PlaceHolderImages.find(p => p.id === 'game-geography');
const gameCode = PlaceHolderImages.find(p => p.id === 'game-coding');

export const mockQuizzes: Quiz[] = [
    { id: 'math-1', title: 'Algèbre de base', subject: 'Mathématiques', description: 'Testez vos compétences en algèbre.', questionCount: 10, thumbnailUrl: quizMath?.imageUrl || '', imageHint: quizMath?.imageHint || ''},
    { id: 'history-1', title: "L'Empire du Mali", subject: 'Histoire', description: 'Découvrez la riche histoire de l\'Empire du Mali.', questionCount: 15, thumbnailUrl: quizHistory?.imageUrl || '', imageHint: quizHistory?.imageHint || ''},
    { id: 'science-1', title: 'Le Cycle de l\'Eau', subject: 'Sciences', description: 'Comprenez les différentes étapes du cycle de l\'eau.', questionCount: 12, thumbnailUrl: quizScience?.imageUrl || '', imageHint: quizScience?.imageHint || ''},
];

export const mockGames: Game[] = [
    { id: 'geo-1', title: 'Capitales du Monde', description: 'Associez les pays à leurs capitales.', thumbnailUrl: gameGeo?.imageUrl || '', imageHint: gameGeo?.imageHint || ''},
    { id: 'code-1', title: 'Logique de Blocs', description: 'Apprenez les bases de la programmation avec des blocs.', thumbnailUrl: gameCode?.imageUrl || '', imageHint: gameCode?.imageHint || ''},
];

export const mockUsersForAdmin: Omit<User, 'points'>[] = [
  { id: 'user-123', name: 'Aïcha Traoré', email: 'aicha.t@example.com', role: 'student', avatarUrl: avatar1?.imageUrl || '', createdAt: '2023-09-01' },
  { id: 'user-456', name: 'Moussa Diarra', email: 'moussa.d@example.com', role: 'student', avatarUrl: avatar2?.imageUrl || '', createdAt: '2023-09-02' },
  { id: 'user-789', name: 'Fatoumata Coulibaly', email: 'fatou.c@example.com', role: 'student', avatarUrl: avatar3?.imageUrl || '', createdAt: '2023-09-03' },
  { id: 'teacher-1', name: 'Prof. Diallo', email: 'prof.diallo@example.com', role: 'teacher', avatarUrl: 'https://picsum.photos/seed/diallo/100/100', createdAt: '2023-08-15' },
  { id: 'admin-1', name: 'Admin', email: 'admin@malibots.com', role: 'admin', avatarUrl: 'https://picsum.photos/seed/admin/100/100', createdAt: '2023-08-01' },
];

export const mockCoursesForAdmin: Course[] = [
    { 
        id: 'course-1', 
        title: 'Introduction à la Biologie', 
        author: 'Prof. Diallo', 
        type: 'Texte', 
        createdAt: '2023-10-05', 
        description: 'Un cours fondamental sur la biologie, qui explore la structure cellulaire, la génétique et l\'évolution. Parfait pour les débutants.',
        chapters: [
            { id: 'chap-1-1', title: 'La Cellule : Unité de la Vie', content: 'Ce chapitre explore la brique fondamentale de la vie : la cellule. Nous examinerons les différences entre les cellules procaryotes et eucaryotes, et nous nous plongerons dans les organites qui composent une cellule eucaryote typique, comme le noyau, les mitochondries et le réticulum endoplasmique.'},
            { id: 'chap-1-2', title: 'Les Principes de la Génétique', content: 'Ici, nous aborderons les principes de la génétique, en commençant par les travaux de Mendel sur l\'hérédité et en progressant jusqu\'à la structure de l\'ADN et la manière dont l\'information génétique est traduite en protéines.'},
            { id: 'chap-1-3', title: 'Théorie de l\'Évolution', content: 'Enfin, nous explorerons la théorie de l\'évolution par la sélection naturelle, une pierre angulaire de la biologie moderne qui explique l\'incroyable diversité de la vie sur Terre.'},
        ]
    },
    { 
        id: 'course-2', 
        title: 'Leçon de Géométrie', 
        author: 'Prof. Diallo', 
        type: 'Vidéo', 
        createdAt: '2023-10-10', 
        description: 'Une série de leçons vidéo sur les formes géométriques de base, leurs propriétés et comment calculer leur aire et leur périmètre.',
        chapters: [
            { id: 'chap-2-1', title: 'Les Formes en 2D', videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL35B83321A4329245', content: 'Apprenez à identifier les carrés, les cercles, les triangles et d\'autres formes bidimensionnelles.'},
            { id: 'chap-2-2', title: 'Calcul du Périmètre et de l\'Aire', videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL35B83321A4329245', content: 'Maîtrisez les formules pour calculer le périmètre et l\'aire des formes de base.'},
        ]
    },
    { 
        id: 'course-3', 
        title: 'La Révolution Française', 
        author: 'Prof. Cissé', 
        type: 'Mixte', 
        createdAt: '2023-10-12', 
        description: 'Un cours complet sur la Révolution française, combinant des vidéos d\'introduction et des analyses textuelles approfondies pour une compréhension complète.',
        chapters: [
            { id: 'chap-3-1', title: 'Les Causes de la Révolution', videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL35B83321A4329245', content: 'Explorez les causes profondes de la révolution, y compris les inégalités sociales, la crise financière de l\'Ancien Régime et l\'influence des idées des Lumières.'},
            { id: 'chap-3-2', title: 'Les Événements Clés', content: 'Suivez les événements clés, de la prise de la Bastille à la Terreur, en examinant le rôle de figures majeures comme Robespierre, Danton et Marat.' },
            { id: 'chap-3-3', title: 'L\'Héritage de la Révolution', content: 'Analysez l\'héritage durable de la Révolution, notamment la Déclaration des droits de l\'homme et du citoyen, et son impact sur le monde moderne.'},
        ]
    },
     { id: 'course-4', title: 'Quiz sur la Révolution Française', author: 'Prof. Cissé', type: 'Quiz', createdAt: '2023-10-12', description: 'Un quiz interactif créé par un enseignant.', chapters: [] },

];
