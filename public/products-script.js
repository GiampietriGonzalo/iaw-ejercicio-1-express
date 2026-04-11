//product-list
document.addEventListener("DOMContentLoaded", () => {
    const topnavContainer = document.getElementById('topnav-container');
	if (topnavContainer) {
		fetch('topnav.html')
			.then(response => response.text())
			.then(html => {
				topnavContainer.innerHTML = html;
			});
	}

    fetchProducts();
});

async function fetchProducts() {
    const productList = document.getElementById('product-list');

    try {
        const result = await fetch('/api/productos');
        const products = await result.json();

        for (let product of products) {
            const productElement = document.createElement('div');
            productElement.classList.add('item');
            productElement.innerHTML = `
                ${product.name} <br />
                ${product.price}
            `;

            productList.appendChild(productElement);
        }
    } catch (error) {
        productList.innerHTML = '';
        console.log("Error on fetching products");
        console.log(error.message);
    }
    
}