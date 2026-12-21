import {
  addToStorage,
  clearStorage,
  getFromStorage,
  getListFromStorage,
  saveToStorage,
} from '../scripts/storage.js';

const customers = [
  { id: 1, name: 'Anna Berg', email: 'anna@example.com', password: 'anna123' },
  { id: 2, name: 'Erik Lund', email: 'erik@example.com', password: 'erik123' },
];

const listAllCustomers = () => {
  return [...customers, ...getListFromStorage('customers')];
};

export const getCustomer = (email) => {
  const customer = listAllCustomers().find(
    (customer) => customer.email.toLowerCase() === email.toLowerCase(),
  );
  return customer === undefined ? null : customer;
};

export const addCustomer = (customer) => {
  const id = listAllCustomers().length + 1;
  addToStorage({ id, ...customer }, 'customers');
};

export const getCurrentCustomer = () => {
  return getFromStorage('currentCustomer');
};

export const loginCustomer = (customer) => {
  saveToStorage(
    { name: customer.name, email: customer.email },
    'currentCustomer',
  );
};

export const logoutCustomer = () => {
  clearStorage('currentCustomer');
};
