export function formatPrice(price) {
  return new Intl.NumberFormat('en-NP', {
    maximumFractionDigits: 0,
  }).format(price)
}
