// Cargar topnav.html dinámicamente en todas las páginas
document.addEventListener('DOMContentLoaded', function() {
	const topnavContainer = document.getElementById('topnav-container');
	if (topnavContainer) {
		fetch('topnav.html')
			.then(response => response.text())
			.then(html => {
				topnavContainer.innerHTML = html;
			});
	}
});

let messages = [];

function addMessage() {
    console.debug('addMessage function called');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    const name = nameInput.value;
    const message = messageInput.value;
    
    if (name && message) {
        messages.push({ name, message });
        displayMessages();
    }
};

function displayMessages() {
    const messagesContainer = document.getElementById('messages-container');
    messagesContainer.innerHTML = `
        <h2>Mensajes recibidos</h2>
    `;

    for (let i = 0; i < messages.length; i++) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('item');
        messageElement.innerHTML = `
        <strong>Nombre: </strong> ${messages[i].name}
        <br>
        ${messages[i].message}
        `;

        messagesContainer.appendChild(messageElement);
    }
}

async function postMessage() {
    const name = document.getElementById('nombre').value;
    const message = document.getElementById('mensaje').value;

    try {
        const response = await fetch('/api/contacto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: name,
                message: message
            })
        });

        const data = await response.json();
        const container = document.getElementById('text-container');
        const messageElement = document.createElement('div');

        messageElement.classList.add('item');
        messageElement.innerHTML = `
            ${data.name} <br />
             ${data.message}
        `;

        container.appendChild(messageElement);
   
    } catch (error) {
        console.log('Error al hacer post del mensaje');
        console.log(error.message);
    }
}

let phraseGiven = false;
async function fetchPhrase() {
    if (!phraseGiven) {
        phraseGiven = true;
        const container = document.getElementsByClassName('container')[0];
        try {
            const response = await fetch('/frase');
            const phrase = await response.json();
            console.log(phrase);
            container.innerHTML += `
                <p><strong>Frase del día:</strong> ${phrase.phrase}</p>
            `;

            document.getElementById('phrase-container').innerHTML = '<br />';
        } catch (error) {
            console.log('Error al obtener la frase');
            console.log(error.message);
        }
    }
}