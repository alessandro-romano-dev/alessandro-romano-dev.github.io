const text = 'Alessandro Romano';
const target = document.getElementById('typing-name');
let index = 0;

function typeText() {
    if (index < text.length) {
        target.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeText, 90);
    } else {
        const cursor = document.createElement('span');
        cursor.classList.add('cursor');
        target.appendChild(cursor);
    }
}

window.addEventListener('load', typeText);