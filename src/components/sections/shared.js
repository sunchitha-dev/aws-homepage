import {
  Home, Cloud, Building2, CalendarDays, Image as ImageIcon,
  UserPlus, Server, Cpu,
  Award, Target, Lightbulb, GraduationCap, Briefcase, BadgeCheck, Rocket,
} from 'lucide-react';

export const FONT = "'Inter', system-ui, sans-serif";
export const FONT_DISPLAY = "'Outfit', sans-serif";
export const DARK = '#161d26';
export const CHARCOAL = '#232F3E';
export const GREY = '#5A6577';
export const GREY_DARK = '#4A5568';
export const NEON = 'linear-gradient(to right, #FF007F, #FFDD00)';
export const ORANGE = '#FF9900';

export const GLASS = {
  background: 'rgba(255,255,255,0.40)',
  backdropFilter: 'blur(48px)',
  WebkitBackdropFilter: 'blur(48px)',
  border: '1px solid rgba(255,255,255,0.60)',
  boxShadow: '0 16px 48px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.03)',
};

export const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 32px' };

export const FULL_GRADIENTS = [
  'linear-gradient(135deg, rgba(0, 115, 187, 0.1), rgba(255, 153, 0, 0.15))',
  'linear-gradient(135deg, rgba(0, 115, 187, 0.1), rgba(29, 129, 2, 0.15))',
  'linear-gradient(135deg, rgba(255, 153, 0, 0.1), rgba(35, 47, 62, 0.15))',
  'linear-gradient(135deg, rgba(29, 129, 2, 0.1), rgba(0, 115, 187, 0.15))',
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about-aws', label: 'About AWS', icon: Cloud },
  { id: 'about-sdg', label: 'About AWS SBG REC', icon: Building2 },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
];

export const JOURNEY_STAGES = [
  { id: 'home', icon: UserPlus, label: 'Beginner', sub: 'Cloud Basics', color: '#06B6D4' },
  { id: 'about-aws', icon: GraduationCap, label: 'Learner', sub: 'AWS Services', color: '#22C55E' },
  { id: 'about-sdg', icon: Briefcase, label: 'Builder', sub: 'Real Projects', color: '#F59E0B' },
  { id: 'events', icon: BadgeCheck, label: 'Certified', sub: 'AWS Credentials', color: '#8B5CF6' },
  { id: 'gallery', icon: Rocket, label: 'Expert', sub: 'Cloud Leader', color: '#F43F5E' },
];

export const JOURNEY_CONTENT = [
  { title: 'Beginner', description: 'Start your cloud journey with AWS fundamentals. Learn core concepts, explore the AWS console, and build a solid foundation in cloud computing basics.' },
  { title: 'Learner', description: 'Dive deeper into AWS services. Master compute, storage, database, and networking services through hands-on labs and real-world scenarios.' },
  { title: 'Builder', description: 'Apply your knowledge to build real projects. Design and deploy cloud solutions, work with infrastructure as code, and develop serverless applications.' },
  { title: 'Certified', description: 'Validate your skills with industry-recognized AWS certifications. Prepare for and earn credentials that demonstrate your cloud expertise to employers.' },
  { title: 'Expert', description: 'Mentor others, lead projects and launch your cloud career with confidence. Guide the next generation of cloud practitioners.' },
];

export const SDG_CARDS = [
  { id: 'aim', title: 'Aim of AWS SBG REC', description: 'To cultivate a vibrant ecosystem of student cloud practitioners at Rajalakshmi Engineering College by providing structured learning pathways, hands-on labs, and industry mentorship.', icon: Target },
  { id: 'purpose', title: 'Purpose', description: 'Bridge the gap between academic curriculum and industry demands by equipping students with real-world cloud skills, fostering innovation, and building a talent pipeline for the cloud-first future.', icon: Lightbulb },
  { id: 'cert-1', title: 'AWS Cloud Practitioner', description: 'Guided preparation for the AWS Cloud Practitioner certification \u2014 the foundational credential validating cloud fluency and core AWS service knowledge for REC students.', icon: Award },
  { id: 'cert-2', title: 'AWS Solutions Architect', description: 'Advanced certification pathway enabling students to design distributed systems on AWS with hands-on labs, architecture workshops, and practice examinations.', icon: Server },
  { id: 'cert-3', title: 'AWS Developer Associate', description: 'Specialized track focusing on developing, deploying, and debugging cloud-native applications on AWS. Students gain proficiency in SDKs, CI/CD, and serverless architectures.', icon: Cpu },
];

export const EVENTS_DATA = [
  { id: 1, title: 'Robowolke', date: '29th April 2026', time: '9:00 AM to 2:00 PM', location: 'ANEW104', attendees: 80, description: 'Where robotics meets cloud intelligence. TRS REC x AWS REC present a workshop on DOBOT and Computer Vision Integration with AWS. Open to all UG departments with free registrations and certificates provided.', tag: 'Workshop', poster: '/poster 4.jpeg' },
  { id: 2, title: 'Cloud Matrix', date: '18th April 2026', time: '8 to 10:00 AM', location: 'ANEW104', attendees: 150, description: 'Cloud Computing \u2014 From Basics to Careers & Certifications. Learn cloud fundamentals, career paths, and AWS certifications in one comprehensive session.', tag: 'Community Day', poster: '/poster 1.jpeg' },
  { id: 3, title: 'Community Day', date: 'September 2026', time: '09:30 AM Onwards', location: 'Rajalakshmi Engineering College', attendees: 200, description: 'Experience a day of Cloud, Code, Community and Innovation! A full-day conference planned and delivered entirely by local AWS Student Builder Groups, featuring talks, workshops, and hands-on sessions.', tag: 'Community Day', poster: '/poster 2.jpeg' },
  { id: 4, title: 'Investiture Ceremony', date: '21st February 2026', time: '9:30-12 PM', location: 'ANEW201', attendees: 120, description: 'You are cordially invited to the Investiture Ceremony of AWS Student Builder Group REC. Learn, Innovate, Inspire \u2014 join us as we step into a new chapter of innovation, collaboration and leadership.', tag: 'Ceremony', poster: '/poster 3.jpeg' },
];

export const GALLERY_ITEMS = [
  { id: 1, src: '/pic 1 aws.jpeg', alt: 'Cloud Workshop Session', category: 'Workshops', title: 'Cloud Foundations Workshop', date: 'Mar 2026' },
  { id: 2, src: '/pic 2 aws.jpeg', alt: 'Hackathon Build Session', category: 'Workshops', title: 'Build-a-Thon', date: 'Mar 2026' },
  { id: 3, src: '/pic 3 aws.jpeg', alt: 'Community Meetup', category: 'Community Day', title: 'Community Meetup', date: 'Feb 2026' },
  { id: 4, src: '/pic 4 aws.jpeg', alt: 'Hands-on Lab', category: 'Community Day', title: 'Hands-on Lab Session', date: 'Jan 2026' },
  { id: 6, src: '/pic 6 aws.jpeg', alt: 'Panel Discussion', category: 'Community Day', title: 'Industry Panel Discussion', date: 'Mar 2026' },
  { id: 7, src: '/pic 7 aws.jpeg', alt: 'Community Event', category: 'Community Day', title: 'Community Day Event', date: 'Apr 2026' },
];


