import { listBookings } from '../../data/bookings.js';
import {
  addCourse,
  courseNumberExists,
  listAllCourses,
} from '../../data/courses.js';
import { showMessage } from '../../scripts/dialog.js';
import { createContainer, createTextElement } from '../../scripts/dom.js';

const form = document.querySelector('form');
const startDateInput = document.querySelector('#startDate');
const bookingsArea = document.querySelector('#bookings-area');
const defaultImageUrl =
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&h=520&q=75';

const initApp = () => {
  startDateInput.min = new Date().toLocaleDateString('sv-SE');
  displayBookings();
};

const displayBookings = () => {
  bookingsArea.innerHTML = '';

  listAllCourses().forEach((course) => {
    bookingsArea.appendChild(createCourseBookings(course));
  });
};

const createCourseBookings = (course) => {
  const bookings = listBookings(course.id);
  const title = createTextElement(
    'h3',
    `${course.courseNumber} ${course.title} (${bookings.length})`,
    'bookings-title',
  );
  const content =
    bookings.length === 0
      ? createTextElement('p', 'Inga bokningar än', 'no-bookings')
      : createContainer('ul', 'bookings-list', bookings.map(createBookingItem));

  return createContainer('section', 'course-bookings', [title, content]);
};

const createBookingItem = (booking) => {
  return createContainer('li', 'booking', [
    createTextElement('span', booking.customerName, 'booking-name'),
    createTextElement('span', booking.deliveryForm, 'booking-text'),
    createTextElement('span', booking.email, 'booking-text'),
    createTextElement('span', booking.phone, 'booking-text'),
    createTextElement('span', booking.billingAddress, 'booking-text'),
  ]);
};

const handleAddCourse = (e) => {
  e.preventDefault();
  const course = createCourse();

  if (course.deliveryForms.length === 0) {
    showMessage('Kursen sparades inte', 'Välj klassrum, distans eller båda.');
    return;
  }

  if (courseNumberExists(course.courseNumber)) {
    showMessage(
      'Kursen sparades inte',
      `Kursnummer ${course.courseNumber} används redan.`,
    );
    return;
  }

  addCourse(course);
  displayBookings();
  form.reset();
  showMessage('Kursen är sparad', `${course.title} finns nu bland kurserna.`);
};

const createCourse = () => {
  const data = Object.fromEntries(new FormData(form).entries());

  return {
    ...data,
    days: +data.days,
    cost: +data.cost,
    deliveryForms: getSelectedDeliveryForms(),
    imageUrl: defaultImageUrl,
    isPopular: false,
  };
};

const getSelectedDeliveryForms = () => {
  const checkboxes = Array.from(
    form.querySelectorAll('input[name="deliveryForms"]:checked'),
  );
  return checkboxes.map((checkbox) => checkbox.value);
};

document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleAddCourse);
