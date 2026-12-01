// JS del front: pequeños efectos (la página ya llega pintada desde el servidor)

// 1. Efecto de aparición del contenido principal
const main = document.querySelector('main');
main.classList.add('fade');
requestAnimationFrame(() => main.classList.add('visible'));

// 2. Contador de caracteres en el mensaje de contacto
const message = document.querySelector('#message');
if (message) {
  const counter = document.createElement('small');
  message.after(counter);
  const update = () => {
    counter.textContent = `${message.value.length} caracteres`;
  };
  message.addEventListener('input', update);
  update();
}
