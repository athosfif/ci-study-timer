import {duration, remaining, display} from './clock.mjs'
const find = s => document.querySelector(s)
let left = duration, end = null
function render() {
  if (end !== null) left = remaining(end, Date.now())
  if (!left) end = null
  find('time').textContent = display(left)
  find('progress').value = (duration - left) / 1000
  find('#toggle').textContent = end ? 'Pausar' : left && left < duration ? 'Continuar' : 'Iniciar'
  find('p').textContent = end ? 'Em foco' : !left ? 'Sessão concluída' : left === duration ? '25 minutos de foco' : 'Em pausa'
}
find('#toggle').onclick = () => {
  if (end) { left = remaining(end, Date.now()); end = null }
  else end = Date.now() + (left || duration)
  render()
}
find('#reset').onclick = () => { left = duration; end = null; render() }
setInterval(() => { if (end) render() }, 250)
