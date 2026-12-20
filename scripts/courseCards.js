import {
  createContainer,
  createImage,
  createLink,
  createTextElement,
} from './dom.js';
import { formatCost, formatDays, formatDeliveryForms } from './format.js';

const createCourseCard = (course, detailsUrl) => {
  const info = createContainer('div', 'card-info', [
    createTextElement(
      'span',
      formatDeliveryForms(course.deliveryForms),
      'card-label',
    ),
    createTextElement('h3', course.title, 'card-title'),
    createTextElement(
      'p',
      `Start ${course.startDate}, ${formatDays(course.days)}`,
      'card-text',
    ),
    createTextElement('p', formatCost(course.cost), 'card-cost'),
    createLink(
      `Läs mer om ${course.title}`,
      `${detailsUrl}?courseId=${course.id}`,
      'btn',
    ),
  ]);

  return createContainer('section', 'card', [
    createImage(course.imageUrl, ''),
    info,
  ]);
};

export const displayCourses = (courses, container, detailsUrl) => {
  courses.forEach((course) => {
    container.appendChild(createCourseCard(course, detailsUrl));
  });
};
