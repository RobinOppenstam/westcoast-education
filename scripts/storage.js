export const getFromStorage = (key) => {
  return JSON.parse(localStorage.getItem(key));
};

export const getListFromStorage = (key) => {
  const items = getFromStorage(key);
  return items === null ? [] : items;
};

export const saveToStorage = (item, key) => {
  localStorage.setItem(key, JSON.stringify(item));
};

export const addToStorage = (item, key) => {
  const items = getListFromStorage(key);
  items.push(item);
  saveToStorage(items, key);
};

export const clearStorage = (key) => {
  localStorage.removeItem(key);
};
