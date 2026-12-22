import prePrimary from '../assets/academy-photos/butterfly-park-excursion.jpg';
import primary from '../assets/academy-photos/campus-courtyard-students.jpg';
import middle from '../assets/academy-photos/science-exhibition-models.jpg';
import seniorSecondary from '../assets/academy-photos/toppers-bag-medal-felicitation.jpg';

export const academicLevels = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary Education',
    classes: 'Play Group, Nursery, LKG, UKG',
    ageGroup: '3 to 5 Years',
    image: prePrimary,
    imagePosition: 'object-top',
    description: 'A playful, activity-rich environment that stimulates wonder, early motor skills, language fluency, and foundational numeracy through hands-on discovery.',
    highlights: [
      'Play-way method & sensory learning kits',
      'Phonics, basic vocabulary & storytelling',
      'Motor skills development & creative expression',
      'Gentle ethics and social sharing habits'
    ]
  },
  {
    id: 'primary',
    title: 'Primary Education',
    classes: 'Class 1st to Class 5th',
    ageGroup: '6 to 10 Years',
    image: primary,
    imagePosition: 'object-top',
    description: 'Building strong conceptual foundations in Mathematics, Environmental Studies, Languages, and Basic Science experiments, nurturing curious problem solvers.',
    highlights: [
      'Activity-based science demonstration modules',
      'NEP-2020 experiential learning framework',
      'Computer fundamentals & digital literacy',
      'Character building & value-based assemblies'
    ]
  },
  {
    id: 'middle',
    title: 'Middle School',
    classes: 'Class 6th to Class 8th',
    ageGroup: '11 to 14 Years',
    image: middle,
    imagePosition: 'object-top',
    description: 'Advancing analytical thinking, scientific laboratory inquiry, mathematics applications, social studies, and ethical decision-making for future academic success.',
    highlights: [
      'Hands-on laboratory experiments (Chemistry, Physics, Biology)',
      'Mathematics lab & logic puzzles',
      'Nasha Mukt Vidhyalaya community awareness projects',
      'Inter-house competitions & personality development'
    ]
  },
  {
    id: 'senior',
    title: 'Secondary Education',
    classes: 'Class 9th to Class 10th',
    ageGroup: '14 to 16 Years',
    image: seniorSecondary,
    imagePosition: 'object-top',
    description: 'Comprehensive UP Board High School (Class 10th) board examination preparation with strong conceptual clarity across Science, Mathematics, Languages, and Social Studies.',
    highlights: [
      'Complete UP Board Exam Preparation (Classes IX–X)',
      'Dedicated Physics, Chemistry, Biology & Computer labs',
      'Regular board-pattern mock tests & personalized doubt clearing',
      'Career counseling & competitive exam foundation support'
    ]
  }
];

export const coreSubjects = [
  { title: "Science & Technology", desc: "Interactive lab sessions, physical experiments, observation skills, and scientific method application.", icon: "FlaskConical" },
  { title: "Mathematics & Logic", desc: "Conceptual understanding, pattern recognition, lab-based math tools, and problem-solving strategies.", icon: "Calculator" },
  { title: "Languages & Communication", desc: "English fluency, Hindi literature, public speaking, creative writing, and expression.", icon: "BookOpen" },
  { title: "Ethics & Social Studies", desc: "Environmental ethics, civics, history, empathy, community projects, and moral values.", icon: "HeartHandshake" }
];
