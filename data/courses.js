import { addToStorage, getListFromStorage } from '../scripts/storage.js';

const courses = [
  {
    id: 1,
    title: 'JavaScript Grund',
    courseNumber: 'WE-101',
    days: 5,
    cost: 14900,
    startDate: '2027-03-08',
    deliveryForms: ['Klassrum', 'Distans'],
    isPopular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Lär dig grunderna i JavaScript. Vi går igenom variabler, funktioner, arrayer och hur du gör en webbsida interaktiv.',
  },
  {
    id: 2,
    title: 'React för webbutvecklare',
    courseNumber: 'WE-205',
    days: 4,
    cost: 16900,
    startDate: '2027-04-12',
    deliveryForms: ['Klassrum', 'Distans'],
    isPopular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Bygg moderna gränssnitt med komponenter. Du lär dig state, props och hur du strukturerar en större applikation.',
  },
  {
    id: 3,
    title: 'Modern HTML och CSS',
    courseNumber: 'WE-100',
    days: 3,
    cost: 9900,
    startDate: '2027-02-15',
    deliveryForms: ['Distans'],
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Skapa responsiva webbsidor med semantisk HTML, Flexbox och CSS Grid som fungerar i alla skärmstorlekar.',
  },
  {
    id: 4,
    title: 'Mobila appar med React Native',
    courseNumber: 'WE-310',
    days: 5,
    cost: 18900,
    startDate: '2027-05-17',
    deliveryForms: ['Klassrum'],
    isPopular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Utveckla appar för både iOS och Android med en gemensam kodbas och publicera din första app.',
  },
  {
    id: 5,
    title: 'Databaser och SQL',
    courseNumber: 'WE-120',
    days: 3,
    cost: 11900,
    startDate: '2027-03-22',
    deliveryForms: ['Klassrum', 'Distans'],
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Designa en databas från grunden och ställ frågor mot den med SQL. Kursen passar dig som är ny inom databaser.',
  },
  {
    id: 6,
    title: 'UX för utvecklare',
    courseNumber: 'WE-140',
    days: 2,
    cost: 7900,
    startDate: '2027-04-26',
    deliveryForms: ['Klassrum'],
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Skissa, testa och förbättra användarflöden. Du får enkla metoder att använda direkt i dina egna projekt.',
  },
  {
    id: 7,
    title: 'Servrar och drift',
    courseNumber: 'WE-220',
    days: 4,
    cost: 15900,
    startDate: '2027-06-07',
    deliveryForms: ['Distans'],
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Publicera, övervaka och felsök webbapplikationer. Vi arbetar med riktiga driftmiljöer under hela kursen.',
  },
  {
    id: 8,
    title: 'Säkerhet i webbapplikationer',
    courseNumber: 'WE-230',
    days: 2,
    cost: 12900,
    startDate: '2027-05-10',
    deliveryForms: ['Klassrum', 'Distans'],
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&h=520&q=75',
    description:
      'Förstå de vanligaste säkerhetshålen på webben och hur du skyddar dina användare och deras uppgifter.',
  },
];

export const listAllCourses = () => {
  return [...courses, ...getListFromStorage('courses')];
};

export const listUpcomingCourses = () => {
  const today = new Date();

  return listAllCourses()
    .filter((course) => new Date(course.startDate) > today)
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
};

export const listPopularCourses = () => {
  return listUpcomingCourses().filter((course) => course.isPopular);
};

export const getCourse = (id) => {
  const course = listAllCourses().find((course) => course.id === +id);
  return course === undefined ? null : course;
};

export const courseNumberExists = (courseNumber) => {
  return listAllCourses().some(
    (course) =>
      course.courseNumber.toLowerCase() === courseNumber.toLowerCase(),
  );
};

export const addCourse = (course) => {
  const id = listAllCourses().length + 1;
  addToStorage({ id, ...course }, 'courses');
};
