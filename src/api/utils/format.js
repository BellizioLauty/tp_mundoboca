// src/api/utils/format.js
function formatPrice(n){
  return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
module.exports = { formatPrice };
