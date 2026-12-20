export const createTextElement = (type, text, className) => {
  const element = document.createElement(type);
  element.textContent = text;
  element.classList.add(className);
  return element;
};

export const createContainer = (type, className, children) => {
  const container = document.createElement(type);
  container.classList.add(className);
  children.forEach((child) => container.appendChild(child));
  return container;
};

export const createImage = (imageUrl, alt) => {
  const image = document.createElement('img');
  image.setAttribute('src', imageUrl);
  image.setAttribute('alt', alt);
  return image;
};

export const createLink = (text, url, className) => {
  const link = createTextElement('a', text, className);
  link.setAttribute('href', url);
  return link;
};

export const createInfoRow = (label, value) => {
  return createContainer('div', 'info-row', [
    createTextElement('span', label, 'info-label'),
    createTextElement('span', value, 'info-value'),
  ]);
};
