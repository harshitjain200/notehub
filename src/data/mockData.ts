export interface Note {
  id: string;
  title: string;
  subject: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  thumbnail: string;
}

export const notes: Note[] = [
  {
    id: '1',
    title: 'Advanced Data Structures & Algorithms',
    subject: 'Computer Science',
    description: 'Comprehensive guide to Trees, Graphs, Heaps, and dynamic programming concepts with examples in C++.',
    author: 'Dr. A. Sharma',
    date: 'Jan 15, 2026',
    readTime: '15 min read',
    tags: ['DSA', 'Algorithms', 'C++'],
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    title: 'Operating System Internals',
    subject: 'Computer Science',
    description: 'Deep dive into process management, memory management, and file systems. Includes Unix commands.',
    author: 'Prof. R. Kumar',
    date: 'Jan 10, 2026',
    readTime: '20 min read',
    tags: ['OS', 'Linux', 'Kernel'],
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    title: 'Calculus II: Integration Techniques',
    subject: 'Mathematics',
    description: 'Master advanced integration, sequences, and series. tailored for engineering students.',
    author: 'S. Patel',
    date: 'Jan 20, 2026',
    readTime: '12 min read',
    tags: ['Math', 'Calculus', 'Engineering'],
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '4',
    title: 'Digital Logic Design',
    subject: 'Electronics',
    description: 'From boolean algebra to sequential circuits. A complete semester overview.',
    author: 'K. Lee',
    date: 'Dec 28, 2025',
    readTime: '18 min read',
    tags: ['Electronics', 'Circuits', 'Logic'],
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '5',
    title: 'Introduction to Machine Learning',
    subject: 'AI & Data Science',
    description: 'Basics of supervised and unsupervised learning, regression, and neural networks.',
    author: 'M. Gupta',
    date: 'Jan 05, 2026',
    readTime: '25 min read',
    tags: ['AI', 'ML', 'Python'],
    thumbnail: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=400',
  }
];
