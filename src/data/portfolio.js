/**
 * Centralized portfolio data - all personal details, projects, skills, etc.
 * Update these values when you provide actual assets and links.
 */

export const portfolioData = {
  // Personal info
  name: 'B. Varun Sandesh',
  tagline: 'AI & ML Engineering Student | Aspiring Software Engineer',
  subtitle: 'Building Intelligent Solutions Through Code',
  shortIntro: 'Aspiring Software Engineer and AI/ML Developer with a strong foundation in full-stack development and machine learning. Passionate about building scalable applications and intelligent systems.',


  // Navigation
  navLinks: [
    { label: 'Home', hash: 'hero' },
    { label: 'Projects', hash: 'projects' },
    { label: 'Skills', hash: 'skills' },
    { label: 'Education', hash: 'education' },
    { label: 'Contact', hash: 'contact' },
  ],


  // Projects - first 3 are featured
  projects: [
    {
      id: 1,
      title: 'College Enquiry Chatbot',
      description: 'AI-powered chatbot for answering college-related queries.',
      technologies: ['React', 'Python', 'Flask', 'LLM'],
      githubUrl: '#',
      liveDemoUrl: 'https://697ec66335d9cae45f8f9f5a--resonant-longma-56690d.netlify.app/',
      imageAlt: 'College Enquiry Chatbot Screenshot',
      isFeatured: true,
    },
    {
      id: 2,
      title: 'Academic Paper Summarizer',
      description: 'Application focused on summarizing academic research papers.',
      technologies: ['React', 'Node.js', 'Express', 'LLM'],
      githubUrl: 'https://github.com/varun313-git/Acadamic-paper-summerizer',
      liveDemoUrl: '#',
      imageAlt: 'Academic Paper Summarizer Screenshot',
      isFeatured: false,
    },
    {
      id: 3,
      title: 'Vibes Music',
      description: 'Music application developed using web technologies.',
      technologies: ['React', 'HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/varun313-git/VIBES-MUSIC',
      liveDemoUrl: 'https://saregama-vibes-music.vercel.app',
      imageAlt: 'Vibes Music Screenshot',
      isFeatured: false,
    },
    {
      id: 4,
      title: 'Tourism Information & Booking Portal',
      description: 'Tourism information and booking application.',
      technologies: ['Node.js', 'Express.js', 'MySQL', 'React'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Tourism Portal Screenshot',
      isFeatured: false,
    },
    {
      id: 5,
      title: 'Image Recognition in Security Systems Using ML Techniques',
      description: 'Machine Learning-based image recognition project.',
      technologies: ['Python', 'TensorFlow', 'OpenCV'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Image Recognition Screenshot',
      isFeatured: false,
    },
    {
      id: 6,
      title: 'Lab Booking Application',
      description: 'Laboratory booking management application.',
      technologies: ['React', 'LocalStorage'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Lab Booking Screenshot',
      isFeatured: false,
    },
    {
      id: 7,
      title: 'Hostel Management Frontend',
      description: 'Web-based hostel management interface.',
      technologies: ['React', 'Tailwind CSS'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Hostel Management Screenshot',
      isFeatured: false,
    },
    {
      id: 8,
      title: 'Company Searcher UI',
      description: 'Company search interface.',
      technologies: ['React', 'JavaScript', 'CSS'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Company Searcher Screenshot',
      isFeatured: false,
    },
    {
      id: 9,
      title: 'Infras Smart Campus',
      description: 'Smart campus application concept.',
      technologies: ['React', 'Flask', 'MongoDB'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Smart Campus Screenshot',
      isFeatured: false,
    },
    {
      id: 10,
      title: 'Dual-Modality Fatigue & Burnout Risk Estimation System',
      description: 'Research project combining wearable physiological signals and platform behavioral logs.',
      technologies: ['React', 'Flask', 'MongoDB', 'Python', 'Machine Learning'],
      githubUrl: '#',
      liveDemoUrl: '#',
      imageAlt: 'Fatigue Estimation System Screenshot',
      isFeatured: false,
    },
  ],


  // Education
  education: [
    {
      degree: 'B.Tech – Artificial Intelligence & Machine Learning',
      institution: 'Narasaraopeta Engineering College',
      batch: 'Graduation Batch: 2027',
      cgpa: 'Current CGPA: 8.1',
    },
  ],


  // Certifications
  certifications: [
    { name: 'Infosys Springboard – Python', issuer: 'Infosys', url: '#' },
    { name: 'Infosys Springboard – Artificial Intelligence', issuer: 'Infosys', url: '#' },
    { name: 'Infosys Springboard – Machine Learning', issuer: 'Infosys', url: '#' },
    { name: 'Infosys Springboard – Deep Learning', issuer: 'Infosys', url: '#' },
    { name: 'UniAthena – Basics of Python', issuer: 'UniAthena', url: '#' },
    { name: 'Tsinghua – Communicational English', issuer: 'Tsinghua', url: '#' },
    { name: 'NPTEL – Internet of Things', issuer: 'NPTEL', url: '#' },
  ],


  // Experience & Activities
  experience: [
    {
      title: 'Technical Knowledge-Sharing Sessions',
      organization: 'College Technical Club',
      duration: 'Ongoing',
      description: 'Regular sessions sharing knowledge on AI/ML, web development, and open-source tools.',
    },
    {
      title: 'Virtual Internship',
      organization: 'Various Tech Partners',
      duration: '2024',
      description: 'Hands-on experience with real-world projects and development workflows.',
    },
  ],


  // GitHub/profiles
  socialLinks: {
    github: 'https://github.com/varun313-git',
    linkedin: 'https://www.linkedin.com/in/varun-sandesh-bokka/',
    email: 'bokkavarunsandesh@gmail.com',
  },


  // Colors (matching the design specification)
  colors: {
    dark: '#0a0a0f',
    darker: '#05050a',
    card: '#14141f',
    border: '#2a2a3a',
    accent: '#3b82f6',
    accentHover: '#2563eb',
    violet: '#8b5cf6',
    cyan: '#06d6a0',
    muted: '#6b7280',
    mutedSoft: '#a3a3a3',
  },
}