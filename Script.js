const textElement = document.getElementById('text');
const button = document.getElementById('btnRandom');

const messages = ["Hello World!", "Mabuhay!", "Coding is fun!", "Keep it up!"];

button.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    textElement.textContent = messages[randomIndex];
});