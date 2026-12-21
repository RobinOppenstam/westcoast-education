import { getSelectedCourse } from '../../data/bookings.js';
import {
  addCustomer,
  getCurrentCustomer,
  getCustomer,
  loginCustomer,
  logoutCustomer,
} from '../../data/customers.js';
import { showMessage } from '../../scripts/dialog.js';

const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');
const formsArea = document.querySelector('#forms-area');
const accountArea = document.querySelector('#account-area');
const accountName = document.querySelector('#account-name');
const logoutButton = document.querySelector('#logout');

const initApp = () => {
  const customer = getCurrentCustomer();
  const isLoggedIn = customer !== null;

  formsArea.hidden = isLoggedIn;
  accountArea.hidden = !isLoggedIn;

  if (isLoggedIn) {
    accountName.textContent = customer.name;
  }
};

const handleLogin = (e) => {
  e.preventDefault();
  const { email, password } = getFormValues(loginForm);
  const customer = getCustomer(email);

  if (customer === null || customer.password !== password) {
    showMessage(
      'Det gick inte att logga in',
      'Fel e-postadress eller lösenord.',
    );
    return;
  }

  loginAndContinue(customer);
};

const handleRegister = (e) => {
  e.preventDefault();
  const customer = getFormValues(registerForm);

  if (getCustomer(customer.email) !== null) {
    showMessage(
      'Kontot finns redan',
      'Det finns redan ett konto med den e-postadressen. Logga in i stället.',
    );
    return;
  }

  addCustomer(customer);
  loginAndContinue(customer);
};

const handleLogout = () => {
  logoutCustomer();
  initApp();
};

const getFormValues = (form) => {
  return Object.fromEntries(new FormData(form).entries());
};

const loginAndContinue = (customer) => {
  loginCustomer(customer);
  location.href =
    getSelectedCourse() === null
      ? '../courses/courses.html'
      : '../booking/booking.html';
};

document.addEventListener('DOMContentLoaded', initApp);
loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);
logoutButton.addEventListener('click', handleLogout);
