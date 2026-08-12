/* ---------------------------------------------------------------
   LXM product catalog.
   Edit this file to add, remove, or update products.
   price is in Algerian Dinar (DA), stored as a plain number.
------------------------------------------------------------------ */

const PRODUCTS = [
  {
    id: "tshirt-oversize",
    name: "T-SHIRT OVERSIZE",
    category: "T-Shirts",
    price: 1800,
    image: "images/tshirt-oversize.jpg",
    description: "An oversized fit tee in soft, heavyweight cotton. Dropped shoulders, a clean crewneck, and a relaxed cut for easy everyday wear."
  }
];

/* Shipping price (DA) per wilaya — cash on delivery, Algeria only. */
const SHIPPING_PRICES = {
  "01 - Adrar": 1500, "02 - Chlef": 800, "03 - Laghouat": 1000, "04 - Oum El Bouaghi": 800,
  "05 - Batna": 800, "06 - Béjaïa": 700, "07 - Biskra": 1000, "08 - Béchar": 1200,
  "09 - Blida": 600, "10 - Bouira": 700, "11 - Tamanrasset": 2000, "12 - Tébessa": 900,
  "13 - Tlemcen": 800, "14 - Tiaret": 900, "15 - Tizi Ouzou": 600, "16 - Alger": 500,
  "17 - Djelfa": 1000, "18 - Jijel": 800, "19 - Sétif": 800, "20 - Saïda": 900,
  "21 - Skikda": 800, "22 - Sidi Bel Abbès": 800, "23 - Annaba": 800, "24 - Guelma": 900,
  "25 - Constantine": 800, "26 - Médéa": 700, "27 - Mostaganem": 800, "28 - M'Sila": 800,
  "29 - Mascara": 800, "30 - Ouargla": 1100, "31 - Oran": 800, "32 - El Bayadh": 1200,
  "33 - Illizi": 1900, "34 - Bordj Bou Arréridj": 800, "35 - Boumerdès": 600, "36 - El Tarf": 900,
  "37 - Tindouf": 1700, "38 - Tissemsilt": 800, "39 - El Oued": 1100, "40 - Khenchela": 900,
  "41 - Souk Ahras": 900, "42 - Tipaza": 600, "43 - Mila": 800, "44 - Aïn Defla": 800,
  "45 - Naâma": 1200, "46 - Aïn Témouchent": 800, "47 - Ghardaïa": 1100, "48 - Relizane": 800,
  "49 - Timimoun": 1500, "50 - Bordj Badji Mokhtar": 1500, "51 - Ouled Djellal": 1000,
  "52 - Béni Abbès": 1200, "53 - In Salah": 1800, "54 - In Guezzam": 2000,
  "55 - Touggourt": 1100, "56 - Djanet": 2200, "57 - El M'Ghair": 1100, "58 - El Meniaa": 1100
};

const WILAYAS = Object.keys(SHIPPING_PRICES);

const SIZES = ["M", "L", "XL"];

/* Where orders get sent — fill these in with your own bot's details.
   See README.md → "Connect your Telegram bot" for how to get both values. */
const STORE_CONTACT = {
  telegramBotToken: "8162844336:AAEMgRb_dpvvlIYro2uQXOm2sLlV1pMvT3I",
  telegramChatId: "1812692481",
  facebookUrl: "https://www.facebook.com/lotfi.hann",
  storeName: "LXM"
};

function formatDA(amount) {
  return amount.toLocaleString("en-US") + " DA";
}

/* Sends a plain text message to your Telegram bot. Used by the order form
   and the newsletter signup box. Throws if the bot isn't configured yet. */
async function sendToTelegram(text) {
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
