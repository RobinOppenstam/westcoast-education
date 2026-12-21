import {
  addToStorage,
  clearStorage,
  getFromStorage,
  getListFromStorage,
  saveToStorage,
} from '../scripts/storage.js';

const bookings = [
  {
    courseId: 2,
    deliveryForm: 'Klassrum',
    customerName: 'Anna Berg',
    billingAddress: 'Strandvägen 4, 442 31 Kungälv',
    email: 'anna@example.com',
    phone: '070-123 45 67',
  },
  {
    courseId: 2,
    deliveryForm: 'Distans',
    customerName: 'Erik Lund',
    billingAddress: 'Hamngatan 12, 444 30 Stenungsund',
    email: 'erik@example.com',
    phone: '070-765 43 21',
  },
  {
    courseId: 4,
    deliveryForm: 'Distans',
    customerName: 'Anna Berg',
    billingAddress: 'Strandvägen 4, 442 31 Kungälv',
    email: 'anna@example.com',
    phone: '070-123 45 67',
  },
];

export const listBookings = (courseId) => {
  return [...bookings, ...getListFromStorage('bookings')].filter(
    (booking) => booking.courseId === courseId,
  );
};

export const hasBooked = (courseId, email) => {
  const booking = listBookings(courseId).find(
    (booking) => booking.email.toLowerCase() === email.toLowerCase(),
  );
  return booking !== undefined;
};

export const addBooking = (booking) => {
  addToStorage(booking, 'bookings');
};

export const getSelectedCourse = () => {
  return getFromStorage('selectedCourse');
};

export const selectCourse = (courseId, deliveryForm) => {
  saveToStorage({ courseId, deliveryForm }, 'selectedCourse');
};

export const clearSelectedCourse = () => {
  clearStorage('selectedCourse');
};
