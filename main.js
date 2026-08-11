(function () {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(
    (p) => `
    <a class="card" href="product.html?id=${p.id}" data-testid="card-${p.id}">
      <div class="card-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="card-price">${formatDA(p.price)}</span>
      </div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-name">${p.name}</h3>
      </div>
    </a>`
  ).join("");
})();
