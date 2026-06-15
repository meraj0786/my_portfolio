export const personalInfo = {
  name: 'Meraj Ali',
  title: 'Software Development Engineer',
  tagline: 'Frontend Developer crafting responsive, scalable, and high-performance web experiences.',
  location: 'Delhi, India',
  email: 'meraj4382@gmail.com',
  phone: '+91 9990302054',
  linkedin: 'https://linkedin.com/in/meraj-ali-34770917a',
  github: 'https://github.com/meraj0786',
};

export const summary =
  'Frontend Developer with 3+ years of experience building responsive, scalable, and high-performance web applications. Proficient in React.js, Next.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Material-UI, and Tailwind CSS. Skilled in RESTful API integration, cross-browser compatibility, and performance optimization. Strong team player experienced in Agile environments, focused on delivering user-friendly and accessible UI solutions.';

export const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      'JavaScript (ES6+)',
      'React.js',
      'Next.js',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Material-UI',
      'Tailwind CSS',
      'Redux',
      'Context API',
      'Redux Toolkit',
      'Redux-thunk',
      'TypeScript',
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      'Node.js',
      'Python',
      'Django',
      'Flask',
      'RESTful APIs',
      'SQL (MySQL)',
      'Git',
      'npm/yarn',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'AWS',
      'GCP',
      'Azure',
      'Vercel', 
    ],
  },
  {
    title: 'Practices',
    skills: [
      'UI/UX Best Practices',
      'Performance Optimization',
      'Accessibility (WCAG)',
      'Agile Methodology',
      'Object-Oriented Programming',
      'Software Testing & QA',
    ],
  },
];

export const experiences = [
  {
    role: 'Software Developer',
    company: 'Agriculture Insurance Company of India Limited (Talent Pro)',
    location: 'New Delhi, India',
    period: '2023 – Present',
    highlights: [
      'Developed and maintained the official AIC website using React.js with responsive, mobile-friendly design.',
      'Built reusable components and integrated RESTful APIs for dynamic modules.',
      'Optimized performance with code splitting, lazy loading, and Redux/Context state management.',
      'Ensured accessibility (WCAG) and implemented SEO-friendly practices.',
    ],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Tech Mahindra',
    location: 'Noida, NSEZ',
    period: '11/2021 – 02/2023',
    highlights: [
      'Built and optimized React.js components with Redux/Context API for product listings, cart, and checkout flows.',
      'Implemented reusable UI modules with React hooks, improving feature delivery and maintainability.',
      'Developed custom form validations for address, payment, and registration forms to ensure accurate data capture.',
      'Integrated OAuth-based social logins (Google, Facebook) with backend APIs for seamless user onboarding.',
      'Enhanced page load performance with code splitting, lazy loading, and API response handling.',
    ],
  },
];

export const projects = [
  {
    title: 'AIC Official Website Revamp',
    period: '2023 – 2024',
    tech: ['React.js', 'Bootstrap', 'Material-UI', 'Redux', 'Context API','Tailwind CSS','React Formik','React Flow'],
    description:
      'Led frontend revamp of aicofindia.com, improving UX and interface design with dynamic modules for policy details, claims, and customer dashboards.',
    highlights: [
      'Managed complex UI states with Redux/Context and optimized performance for faster load times.',
      'Delivered scalable, maintainable code following best practices and Git version control.',
    ],
    link: 'https://aicofindia.com',
  },
  {
    title: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    period: '2024 – Present',
    tech: ['React.js','Redux Toolkit', 'Flask', 'Data Visualization', 'Excel Export','React Formik','sqlalchemy','pandas','mysql'],
    description:
      'Developed React.js frontend integrated with Flask APIs for nationwide crop insurance operations.',
    highlights: [
      'Built reporting, claim workflows, and survey modules to streamline farmer–insurer interactions.',
      'Implemented interactive data visualizations and historical/state-wise claim insights.',
      'Enabled Excel report generation, bulk upload, and inline data edits for large datasets.',
    ],
  },
  {
    title: 'AMS (Asset Management System)',
    period: '2024 – Present',
    tech: ['React.js', 'Flask', 'Role-Based Access', 'Dashboards'],
    description:
      'Developed React.js frontend integrated with Flask APIs for managing company-wide assets.',
    highlights: [
      'Built modules for asset allocation, tracking, and lifecycle management with role-based access.',
      'Implemented Excel upload/export and bulk operations for faster asset management workflows.',
      'Added interactive dashboards and reports with filtering/search for quick decision-making.',
    ],
  },
];

export const education = [{
  degree: 'Bachelor in Technology (B.Tech)',
  institution: 'J.C. Bose University of Science and Technology, YMCA',
  period: '2017 – 2021',
  gpa: '7.43 / 10.0',
  score_type: 'GPA',
},
{
  degree: 'Higher Education(12th)',
  institution: 'Ganesh Shankar Vidyarthi Sarvodya Bal Vidyalaya No. 1 Sarojni Nagar, Delhi',
  period: '2015 – 2017',
  gpa: '79.6% out of 100',
  score_type: 'Percentage',
},
{
  degree: 'Secondary Education(10th)',
  institution: 'Doon Bharti Public School, Faridabad',
  period: '2013 – 2015',
  gpa: '8.4 / 10',
  score_type: 'CGPA',
}
];

export const strengths = [
  'Strong problem-solving and analytical skills',
  'Commitment to continuous learning and technology advancement',
  'Effective time management and prioritization',
  'Knowledge of software testing and quality assurance',
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
