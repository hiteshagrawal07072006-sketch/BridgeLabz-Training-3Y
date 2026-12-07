// Q6: Fetch products from Fake Store API
// Run this file in a browser using the included index.html and Live Server.

async function fetchProducts() {
    const productContainer = document.getElementById("products");
    const message = document.getElementById("message");

    try {
        message.textContent = "Loading products...";

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const products = await response.json();

        console.log("Products received:");
        products.forEach(product => {
            console.log("Title:", product.title);
            console.log("Price:", product.price);
            console.log("Image:", product.image);
        });

        productContainer.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>Price: $${product.price}</p>
            `;

            productContainer.appendChild(card);
        });

        message.textContent = "Products loaded successfully.";
    } catch (error) {
        console.error("Product fetch error:", error);
        message.textContent = "Unable to load products. Please try again.";
    }
}

fetchProducts();
