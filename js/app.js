const container = document.getElementById("product-container");
const search = document.getElementById("search");

function displayProducts(items) {
    container.innerHTML = "";

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + product.price;

        const category = document.createElement("p");
        category.textContent = product.category;

        const link = document.createElement("a");
        link.href = product.link;
        link.textContent = "View Product";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(name, price, category, link);
        container.appendChild(card);
    });
}

search.addEventListener("input", () => {
    const query = search.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    displayProducts(filtered);
});

displayProducts(products);
