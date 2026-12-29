export const duration = 1500000
export const remaining = (end, now) => Math.max(0, end - now)
export function display(ms) {
  const s = Math.ceil(ms / 1000)
  return [Math.floor(s / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':')
}
