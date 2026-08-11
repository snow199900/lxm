(function () {
  const root = document.getElementById("product-root");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  let selectedSize = "M";
  let selectedWilaya = "";

  function wilayaOptions() {
    return WILAYAS.map((w) => {
      const [code, name] = w.split(" - ");
      return `<option value="${w}">${code} — ${name}</option>`;
    }).join("");
  }

  function sizeButtons() {
    return SIZES.map(
      (s) => `<button type="button" class="size-btn${s === selectedSize ? " active" : ""}" data-size="${s}">${s}</button>`
    ).join("");
  }

  function ticketHtml() {
    if (!selectedWilaya) {
      return `<p class="ticket-hint" style="margin-top:14px;">Select your wilaya below to see the shipping cost.</p>`;
    }
    const shipping = SHIPPING_PRICES[selectedWilaya] ?? 0;
    const total = product.price + shipping;
    return `
      <div class="ticket" id="ticket">
        <div class="ticket-row"><span>Product</span><span>${formatDA(product.price)}</span></div>
        <div class="ticket-row"><span>Shipping — ${selectedWilaya}</span><span>${formatDA(shipping)}</span></div>
        <hr class="ticket-divider" />
        <div class="ticket-total"><span>TOTAL — CASH ON DELIVERY</span><span>${formatDA(total)}</span></div>
      </div>`;
  }

  function renderForm() {
    root.innerHTML = `
      <div class="product-grid">
        <div class="order-col">
          <p class="eyebrow product-cat">${product.category}</p>
          <h1 class="product-name">${product.name}</h1>
          <p class="product-price">${formatDA(product.price)}</p>
          <p class="product-desc">${product.description}</p>

          <form id="order-form" novalidate>
            <div>
              <span class="field-label">Size</span>
              <div class="size-row" id="size-row">${sizeButtons()}</div>
            </div>

            <div class="form-field">
              <span class="field-label">Full name</span>
              <input type="text" id="f-name" required placeholder="Your full name" />
            </div>

            <div class="form-field">
              <span class="field-label">Phone number</span>
              <input type="tel" id="f-phone" required placeholder="e.g. 0555 123 456" />
            </div>

            <div class="form-field">
              <span class="field-label">Street &amp; city</span>
              <input type="text" id="f-street" required placeholder="e.g. 12 Rue Didouche Mourad, Alger" />
            </div>

            <div class="form-field">
              <span class="field-label">Wilaya</span>
              <select id="f-wilaya" required>
                <option value="" disabled selected>Select your wilaya…</option>
                ${wilayaOptions()}
              </select>
            </div>

            <div id="ticket-wrap">${ticketHtml()}</div>

            <button type="submit" class="btn btn-primary btn-block" style="margin-top:24px;">
              Place order — Cash on Delivery
            </button>
          </form>
        </div>

        <div class="media-col">
          <div class="product-media" id="zoom-area">
            <img src="${product.image}" alt="${product.name}" />
            <div class="zoom-lens" id="zoom-lens" style="background-image:url('${product.image}'); background-size:250%;"></div>
          </div>
        </div>
      </div>
    `;

    // size selection
    document.getElementById("size-row").addEventListener("click", (e) => {
      const btn = e.target.closest(".size-btn");
      if (!btn) return;
      selectedSize = btn.dataset.size;
      document.querySelectorAll(".size-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });

    // wilaya -> live shipping ticket
    document.getElementById("f-wilaya").addEventListener("change", (e) => {
      selectedWilaya = e.target.value;
      document.getElementById("ticket-wrap").innerHTML = ticketHtml();
    });

    // magnifier
    const area = document.getElementById("zoom-area");
    const lens = document.getElementById("zoom-lens");
    area.addEventListener("mousemove", (e) => {
      const rect = area.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      lens.style.left = `calc(${x}% - 75px)`;
      lens.style.top = `calc(${y}% - 75px)`;
      lens.style.backgroundPosition = `${x}% ${y}%`;
      lens.style.display = "block";
    });
    area.addEventListener("mouseleave", () => (lens.style.display = "none"));

    // submit -> send order straight to your Telegram bot
    document.getElementById("order-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const phone = document.getElementById("f-phone").value.trim();
      const street = document.getElementById("f-street").value.trim();
      const wilaya = document.getElementById("f-wilaya").value;

      if (!name || !phone || !street || !wilaya) {
        alert("Please fill in every field before placing your order.");
        return;
      }

      const shipping = SHIPPING_PRICES[wilaya] ?? 0;
      const total = product.price + shipping;

      const message =
        `🛍 New order — ${STORE_CONTACT.storeName}\n` +
        `Product: ${product.name} (${selectedSize})\n` +
        `Price: ${formatDA(product.price)}\n` +
        `Shipping (${wilaya}): ${formatDA(shipping)}\n` +
        `Total (COD): ${formatDA(total)}\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Address: ${street}, ${wilaya}`;

      const submitBtn = e.target.querySelector("button[type=submit]");
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending order…";

      try {
        await sendOrderToTelegram(message);
        renderSuccess(name);
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Place order — Cash on Delivery";
        alert(
          "We couldn't send your order automatically. Please contact us directly on Facebook to complete it, or try again."
        );
        console.error(err);
      }
    });
  }

  async function sendOrderToTelegram(text) {
    const { telegramBotToken, telegramChatId } = STORE_CONTACT;
    if (!telegramBotToken || telegramBotToken.startsWith("PASTE_") ||
        !telegramChatId || telegramChatId.startsWith("PASTE_")) {
      throw new Error("Telegram bot is not configured yet — set telegramBotToken and telegramChatId in js/products.js");
    }
    const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: telegramChatId, text })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.description || "Telegram API error");
    return data;
  }

  function renderSuccess(name) {
    root.innerHTML = `
      <div class="order-success">
        <div class="check">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <div>
          <h2>Order sent</h2>
          <p>Thank you, ${name}. Your order was sent straight to us —<br />we'll confirm it with you shortly.</p>
        </div>
        <a href="index.html" class="btn btn-outline">Continue shopping</a>
      </div>
    `;
  }

  renderForm();
})();
