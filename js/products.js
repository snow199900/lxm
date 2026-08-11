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
  "01 - Adrar": 1400, "02 - Chlef": 750, "03 - Laghouat": 950, "04 - Oum El Bouaghi": 750,
  "05 - Batna": 750, "06 - Béjaïa": 750, "07 - Biskra": 950, "08 - Béchar": 1150,
  "09 - Blida": 500, "10 - Bouira": 600, "11 - Tamanrasset": 1900, "12 - Tébessa": 850,
  "13 - Tlemcen": 750, "14 - Tiaret": 850, "15 - Tizi Ouzou": 500, "16 - Alger": 380,
  "17 - Djelfa": 850, "18 - Jijel": 750, "19 - Sétif": 750, "20 - Saïda": 850,
  "21 - Skikda": 750, "22 - Sidi Bel Abbès": 750, "23 - Annaba": 750, "24 - Guelma": 850,
  "25 - Constantine": 750, "26 - Médéa": 700, "27 - Mostaganem": 750, "28 - M'Sila": 750,
  "29 - Mascara": 750, "30 - Ouargla": 1050, "31 - Oran": 750, "32 - El Bayadh": 1150,
  "33 - Illizi": 1800, "34 - Bordj Bou Arréridj": 750, "35 - Boumerdès": 500, "36 - El Tarf": 850,
  "37 - Tindouf": 1600, "38 - Tissemsilt": 750, "39 - El Oued": 1050, "40 - Khenchela": 850,
  "41 - Souk Ahras": 850, "42 - Tipaza": 600, "43 - Mila": 750, "44 - Aïn Defla": 750,
  "45 - Naâma": 1150, "46 - Aïn Témouchent": 750, "47 - Ghardaïa": 1050, "48 - Relizane": 750,
  "49 - Timimoun": 1400, "50 - Bordj Badji Mokhtar": 1500, "51 - Ouled Djellal": 950,
  "52 - Béni Abbès": 1150, "53 - In Salah": 1700, "54 - In Guezzam": 2000,
  "55 - Touggourt": 1050, "56 - Djanet": 2400, "57 - El M'Ghair": 1050, "58 - El Meniaa": 1150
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
