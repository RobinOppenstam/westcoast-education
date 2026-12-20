export const formatCost = (cost) => `${cost.toLocaleString('sv-SE')} kr`;

export const formatDays = (days) => (days === 1 ? '1 dag' : `${days} dagar`);

export const formatDeliveryForms = (deliveryForms) => {
  return deliveryForms.join(', ');
};
