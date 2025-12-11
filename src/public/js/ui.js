// src/public/js/ui.js
export function formatPrice(n){
  return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
