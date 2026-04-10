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
        messageElement.classList.add('message-item');
        messageElement.innerHTML = `
        <strong>Nombre: </strong> ${messages[i].name}
        <br>
        ${messages[i].message}
        `;

        messagesContainer.appendChild(messageElement);
    }
}