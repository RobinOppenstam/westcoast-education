import { createContainer, createTextElement } from './dom.js';

export const showMessage = (title, message) => {
  const closeButton = createTextElement('button', 'Stäng', 'btn');
  const dialog = createContainer('dialog', 'message', [
    createTextElement('h2', title, 'message-title'),
    createTextElement('p', message, 'message-text'),
    closeButton,
  ]);

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove());

  document.body.appendChild(dialog);
  dialog.showModal();
  return dialog;
};
