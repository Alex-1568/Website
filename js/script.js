const heading = document.getElementById('greeting');
const button = document.getElementById('btn');

button.addEventListener('click', () => {
  heading.textContent = 'Hello from JavaScript!';
});
