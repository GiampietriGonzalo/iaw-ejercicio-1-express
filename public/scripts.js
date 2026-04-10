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