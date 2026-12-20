import { listPopularCourses } from '../data/courses.js';
import { displayCourses } from './courseCards.js';

const popularCourses = document.querySelector('#popular-courses');

const initApp = () => {
  displayCourses(
    listPopularCourses(),
    popularCourses,
    './pages/course/course-details.html',
  );
};

document.addEventListener('DOMContentLoaded', initApp);
