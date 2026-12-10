export interface SkillItem {
  name: string;
  category: 'Full-Stack' | 'Languages' | 'CS Core';
  focus: string;
  stage: 'Currently Learning' | 'Core Practice' | 'Foundation';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'MERN Stack' | 'DSA & Logic' | 'Systems & OOP';
  scope: string;
  summary: string;
  architectureNotes: string[];
  stack: string[];
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  status: string;
  summary: string;
  coursework: string[];
}

export const PROFILE = {
  name: 'Mohil Rahangdale',
  firstName: 'MOHIL',
  lastName: 'RAHANGDALE',
  initials: 'MR',
  status: 'Second-Year Computer Science & Engineering Student',
  identity: 'Aspiring Full-Stack Developer',
  heroLabel: "HELLO, I'M",
  heroDescription:
    'I enjoy building modern digital experiences, exploring new technologies and solving problems through code.',
  email: 'mohilraha06@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  profileImagePath: '/images/profile.png',
  introVideoPath:
    '/assets/aistudio/Warrior_strikes_ground_with_sword_23aadabb_bef6464f.mp4',
} as const;

export const CURRENT_LEARNING = [
  {
    title: 'MERN Stack Development',
    detail: 'Designing end-to-end applications with MongoDB, Express, React, and Node.js.',
  },
  {
    title: 'Data Structures & Algorithms',
    detail: 'Practicing trees, graphs, dynamic programming, and asymptotic problem solving.',
  },
  {
    title: 'Java & Object-Oriented Design',
    detail: 'Building modular, strongly typed abstractions and clean class architectures.',
  },
  {
    title: 'C++ & Memory Foundations',
    detail: 'Exploring STL containers, pointers, and time-critical algorithmic implementation.',
  },
  {
    title: 'Python & Scripting',
    detail: 'Rapid prototyping, problem solving, and clean automation workflows.',
  },
  {
    title: 'Modern JavaScript',
    detail: 'Mastering asynchronous patterns, DOM architecture, and ESNext fundamentals.',
  },
] as const;

export const SKILLS: SkillItem[] = [
  {
    name: 'React',
    category: 'Full-Stack',
    focus: 'Component architecture, hooks, state management, and interactive UIs',
    stage: 'Currently Learning',
  },
  {
    name: 'Node.js & Express',
    category: 'Full-Stack',
    focus: 'RESTful routing, middleware pipelines, and server-side JavaScript',
    stage: 'Currently Learning',
  },
  {
    name: 'MongoDB',
    category: 'Full-Stack',
    focus: 'Document schema design, CRUD operations, and query indexing',
    stage: 'Currently Learning',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Languages',
    focus: 'Async/await, closures, functional array transforms, and browser APIs',
    stage: 'Core Practice',
  },
  {
    name: 'Java',
    category: 'Languages',
    focus: 'Object-oriented principles, collections framework, and structured design',
    stage: 'Core Practice',
  },
  {
    name: 'C++',
    category: 'Languages',
    focus: 'Standard Template Library (STL), recursion, and competitive DSA practice',
    stage: 'Core Practice',
  },
  {
    name: 'Python',
    category: 'Languages',
    focus: 'Clean algorithmic scripting, data structures, and problem solving',
    stage: 'Foundation',
  },
  {
    name: 'Data Structures & Algorithms',
    category: 'CS Core',
    focus: 'Arrays, linked lists, stacks, queues, trees, sorting, and graph traversal',
    stage: 'Currently Learning',
  },
  {
    name: 'HTML5, CSS3 & Tailwind',
    category: 'Full-Stack',
    focus: 'Semantic markup, responsive grid systems, and accessible interfaces',
    stage: 'Core Practice',
  },
  {
    name: 'Git & Developer Tooling',
    category: 'CS Core',
    focus: 'Branching workflows, clean commit history, and command-line fluency',
    stage: 'Foundation',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mern-task-workspace',
    index: '01',
    title: 'Full-Stack Study & Task Workspace',
    category: 'MERN Stack',
    scope: 'Personal Learning Build · MERN Architecture',
    summary:
      'A full-stack study planner built while learning MongoDB, Express, React, and Node.js to connect a responsive frontend directly to persistent REST endpoints.',
    architectureNotes: [
      'REST API designed with Express route handlers, request validation, and clean error responses.',
      'MongoDB document models separating user subjects, study sessions, and completion states.',
      'React frontend organized around reusable form controls and optimistic UI state updates.',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    highlights: [
      'Structured client-server data flow without third-party state boilerplate',
      'Clean separation between API controllers, schema models, and UI views',
      'Responsive dark-mode layout focused on daily coursework planning',
    ],
  },
  {
    id: 'dsa-pathfinder-lab',
    index: '02',
    title: 'Interactive Algorithm & Traversal Sandbox',
    category: 'DSA & Logic',
    scope: 'DSA Practice Build · Visual Step Execution',
    summary:
      'An interactive visualizer created to deepen understanding of sorting algorithms, binary search, and graph traversal step by step in the browser.',
    architectureNotes: [
      'Generates deterministic animation frames from pure JavaScript algorithm generators.',
      'Allows stepping forward and adjusting execution speed to inspect comparisons and swaps.',
      'Designed to pair C++ / Java textbook theory with immediate visual intuition.',
    ],
    stack: ['JavaScript', 'React', 'Data Structures', 'Algorithms'],
    highlights: [
      'Step-by-step trace of BFS, DFS, Merge Sort, and Quick Sort',
      'Clear color-coded state cues for active, compared, and settled nodes',
      'Built directly from core algorithmic logic without external chart libraries',
    ],
  },
  {
    id: 'oop-library-engine',
    index: '03',
    title: 'Modular Campus Utility & OOP Suite',
    category: 'Systems & OOP',
    scope: 'Academic Practice · Java & C++ Foundations',
    summary:
      'A structured collection of console and core logic modules written in Java and C++ to practice object-oriented design patterns, file I/O, and STL containers.',
    architectureNotes: [
      'Encapsulates entities using inheritance, interfaces, and clean separation of concerns.',
      'Implements custom linked structures, hash-based lookups, and priority queues.',
      'Focused on predictable memory handling, input sanitization, and readable code.',
    ],
    stack: ['Java', 'C++', 'STL', 'Object-Oriented Design'],
    highlights: [
      'Clean class hierarchies modeling real-world scheduling and inventory rules',
      'Strong emphasis on edge-case handling and time-complexity awareness',
      'Zero external dependencies — built using standard language libraries',
    ],
  },
  {
    id: 'python-problem-notebook',
    index: '04',
    title: 'Developer Notes & Code Snippet Vault',
    category: 'MERN Stack',
    scope: 'Frontend & Scripting Exploration',
    summary:
      'A focused personal knowledge base concept for organizing Python scripts, JavaScript patterns, and DSA solutions by topic and time complexity.',
    architectureNotes: [
      'Client-side instant filtering across languages, topics, and problem categories.',
      'Clean typography and keyboard-friendly navigation tailored for rapid review.',
      'Structured data layer ready to integrate with a Node/Express backend.',
    ],
    stack: ['React', 'JavaScript', 'Python', 'Tailwind CSS'],
    highlights: [
      'Instant tagless search and category switching across study notes',
      'Structured notation for Big-O time and space tradeoffs',
      'Minimalist dark surface built for long late-night study sessions',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Present · Second Year',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    status: 'Undergraduate Student',
    summary:
      'Building a strong engineering foundation across core computer science theory, programming languages, and modern full-stack web development.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java & C++)',
      'Database Management Systems',
      'Discrete Mathematics & Logic',
      'Web Technologies & MERN Stack',
    ],
  },
  {
    period: 'Ongoing Self-Directed Focus',
    degree: 'Full-Stack Web & Problem-Solving Track',
    status: 'Active Learning Path',
    summary:
      'Bridging classroom CS fundamentals with hands-on software engineering by building interactive React interfaces, Express APIs, and daily DSA solutions.',
    coursework: [
      'MongoDB, Express.js, React, Node.js',
      'JavaScript Asynchronous Architecture',
      'Python Scripting & Automation',
      'Clean UI Craft & Interactive 3D Web',
    ],
  },
];
