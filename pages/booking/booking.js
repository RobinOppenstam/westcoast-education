import {
  addBooking,
  clearSelectedCourse,
  getSelectedCourse,
  hasBooked,
} from '../../data/bookings.js';
import { getCourse } from '../../data/courses.js';
import { getCurrentCustomer } from '../../data/customers.js';
import { showMessage } from '../../scripts/dialog.js';
import { createInfoRow } from '../../scripts/dom.js';
import { formatCost } from '../../scripts/format.js';

const form = document.querySelector('form');
const summary = document.querySelector('#booking-summary');
const selectedCourse = getSelectedCourse();
const customer = getCurrentCustomer();

const initApp = () => {
  if (selectedCourse === null) {
    goToCourses();
    return;
  }

  if (customer === null) {
    location.href = '../login/login.html';
    return;
  }

  displaySummary(getCourse(selectedCourse.courseId));
  fillInCustomer();
};

const displaySummary = (course) => {
  summary.appendChild(createInfoRow('Kurs', course.title));
  summary.appendChild(createInfoRow('Startdatum', course.startDate));
  summary.appendChild(
    createInfoRow('Genomförs som', selectedCourse.deliveryForm),
  );
  summary.appendChild(createInfoRow('Pris', formatCost(course.cost)));
};

const fillInCustomer = () => {
  form.querySelector('#customerName').value = customer.name;
  form.querySelector('#email').value = customer.email;
};

const handleBooking = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  if (hasBooked(selectedCourse.courseId, data.email)) {
    showMessage(
      'Kursen är redan bokad',
      `Det finns redan en bokning för ${data.email}.`,
    );
    return;
  }

  addBooking({ ...selectedCourse, ...data });
  clearSelectedCourse();

  const dialog = showMessage(
    'Tack för din bokning!',
    `Välkommen till kursen, ${data.customerName}.`,
  );
  dialog.addEventListener('close', goToCourses);
};

const goToCourses = () => {
  location.href = '../courses/courses.html';
};

document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleBooking);
