# LXM — Modern Everyday Clothing

A simple, fast, no-build website for selling clothes online with cash-on-delivery
orders across Algeria. Currently set up as a single-product drop page
(T-SHIRT OVERSIZE, 1,800 DA) — add more products any time by following the
"Editing your products" section below. Plain HTML/CSS/JS — no framework, no server, no database
needed, so it publishes straight to **GitHub Pages** for free.

## What's in here

```
index.html      → home page (hero + product grid)
product.html     → single product page (size, address form, live shipping total)
about.html       → about / contact page
css/style.css    → all styling
js/products.js   → your product catalog + shipping prices (EDIT THIS to change products)
js/main.js       → renders the product grid on the home page
js/product.js     → renders the product page + order form
images/          → product photos
```

## How orders work (no backend)

Since this is a static site (nothing to host or pay for), there's no database.
When a customer fills in the order form and taps **"Place order"**, the site sends
the order details straight to **your own Telegram bot**, which forwards it to you
as a chat message — so it lands on your phone instantly, no app needs to open.

**This copy is already connected** — `js/products.js` has your bot token and
chat ID filled in. Orders will land in your Telegram chat with the bot as soon
as you publish. You only need the steps below if you ever create a new bot or
want orders sent somewhere else.

### Connect your Telegram bot (already done — for reference only)

You need two things: a **bot token** and your **chat ID**. Takes about 3 minutes.

1. Open Telegram and search for **@BotFather** (the official bot for creating bots).
2. Send `/newbot`, give it a name, then a username ending in `bot` (e.g. `lxm_orders_bot`).
3. BotFather replies with a **token** — a long string like
   `123456789:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`. Copy it.
4. Now open a chat with **your new bot** (search its username) and send it any
   message, e.g. "hi" — this lets it know where to deliver orders.
5. In your browser, visit this URL, replacing `<TOKEN>` with your token:
   `https://api.telegram.org/bot<TOKEN>/getUpdates`
6. You'll see some JSON text. Find `"chat":{"id":123456789,...}` — that number
   is your **chat ID**. Copy it.
7. Open `js/products.js` in this project and paste both values in:

```js
const STORE_CONTACT = {
  telegramBotToken: "123456789:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  telegramChatId: "123456789",
  facebookUrl: "https://www.facebook.com/your-page",
  storeName: "LXM"
};
```

8. Save the file, refresh the site, and place a test order — it should appear
   in your Telegram chat with the bot within a second or two.

**A note on privacy:** because this site has no server, the bot token lives in
the website's public JavaScript code, visible to anyone who looks. That token
can only be used to *send messages as your bot* — it can't access your Telegram
account, contacts, or anything else. Worst case, someone could spam your order
chat; if that ever happens, message @BotFather with `/revoke` to reset the
token and update it here. For a small storefront like this, that trade-off is
standard and fine — just don't reuse a bot token for anything sensitive.

If you'd rather orders go to a **Telegram group** (e.g. shared with a
teammate) instead of your personal chat, add the bot to that group and use the
group's chat ID (also visible via the same `getUpdates` URL) instead.

## Editing your products

Open `js/products.js`. Each product looks like this:

```js
{
  id: "wool-crewneck",          // used in the URL: product.html?id=wool-crewneck
  name: "Merino Wool Crewneck",
  category: "Knitwear",
  price: 19500,                  // in DA, no commas
  image: "images/wool-crewneck.jpg",
  description: "..."
}
```

Add a new product by copying one of these blocks, giving it a new `id`, and
dropping a photo into the `images/` folder. Remove a product by deleting its
block. Shipping prices per wilaya live in the same file, in `SHIPPING_PRICES`.

## Publishing to GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `lxm-store`) — keep it **public**.
2. Upload everything in this folder to that repository (drag-and-drop on
   GitHub's "Add file → Upload files" page works fine, or use `git push` if
   you're comfortable with the command line).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick the **main** branch and the **/ (root)** folder, then **Save**.
6. Wait about a minute — GitHub will give you a live link that looks like
   `https://your-username.github.io/lxm-store/`.

That's it — no build step, no server, no environment variables. Any time you
want to update a price, a product photo, or your contact number, edit the file
on GitHub (or push a new commit) and the live site updates automatically.

## Running it locally before you publish

You can just double-click `index.html` to open it in a browser, or, for a
closer-to-production preview, run a tiny local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
