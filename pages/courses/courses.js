import { listPopularCourses, listUpcomingCourses } from '../../data/courses.js';
import { displayCourses } from '../../scripts/courseCards.js';

const popularCourses = document.querySelector('#popular-courses');
const upcomingCourses = document.querySelector('#upcoming-courses');
const detailsUrl = '../course/course-details.html';

const initApp = () => {
  displayCourses(listPopularCourses(), popularCourses, detailsUrl);
  displayCourses(listUpcomingCourses(), upcomingCourses, detailsUrl);
};

document.addEventListener('DOMContentLoaded', initApp);
