(function () {
  const grid = document.getElementById("product-grid");
  if (grid) {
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
  }

  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const submitBtn = document.getElementById("newsletter-submit");
      const email = emailInput.value.trim();
      if (!email) return;

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      try {
        await sendToTelegram(`📩 New newsletter subscriber — ${STORE_CONTACT.storeName}\nEmail: ${email}`);
        newsletterForm.reset();
        submitBtn.textContent = "Subscribed ✓";
        setTimeout(() => {
          submitBtn.textContent = "Subscribe";
          submitBtn.disabled = false;
        }, 2500);
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Subscribe";
        alert("Something went wrong — please try again in a moment.");
        console.error(err);
      }
    });
  }
})();
