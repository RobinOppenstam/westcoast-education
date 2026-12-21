import { selectCourse } from '../../data/bookings.js';
import { getCourse } from '../../data/courses.js';
import { getCurrentCustomer } from '../../data/customers.js';
import {
  createContainer,
  createImage,
  createInfoRow,
  createTextElement,
} from '../../scripts/dom.js';
import {
  formatCost,
  formatDays,
  formatDeliveryForms,
} from '../../scripts/format.js';

const pageTitle = document.querySelector('#page-title');
const detailsArea = document.querySelector('#details-area');

const initApp = () => {
  const courseId = location.search.split('=')[1];
  const course = getCourse(courseId);

  if (course === null) {
    pageTitle.textContent = 'Kursen finns inte';
    return;
  }

  displayCourse(course);
};

const displayCourse = (course) => {
  pageTitle.textContent = course.title;
  document.title = `${course.title} | Westcoast Education`;

  detailsArea.appendChild(createImage(course.imageUrl, course.title));
  detailsArea.appendChild(createCourseInfo(course));
};

const createCourseInfo = (course) => {
  return createContainer('div', 'info', [
    createTextElement('p', course.description, 'description'),
    createInfoRow('Kursnummer', course.courseNumber),
    createInfoRow('Längd', formatDays(course.days)),
    createInfoRow('Startdatum', course.startDate),
    createInfoRow('Genomförs som', formatDeliveryForms(course.deliveryForms)),
    createInfoRow('Pris', formatCost(course.cost)),
    createBookingButtons(course),
  ]);
};

const createBookingButtons = (course) => {
  const buttons = course.deliveryForms.map((deliveryForm) => {
    const button = createTextElement(
      'button',
      `Boka ${deliveryForm.toLowerCase()}`,
      'btn',
    );
    button.addEventListener('click', () =>
      handleSelectCourse(course.id, deliveryForm),
    );
    return button;
  });

  return createContainer('div', 'booking-buttons', buttons);
};

const handleSelectCourse = (courseId, deliveryForm) => {
  selectCourse(courseId, deliveryForm);
  location.href =
    getCurrentCustomer() === null
      ? '../login/login.html'
      : '../booking/booking.html';
};

document.addEventListener('DOMContentLoaded', initApp);
