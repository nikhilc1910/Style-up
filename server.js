const express = require("express");
const cors = require("cors");
const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// Sample offers data
const offers = [
  {
    id: 1,
    title: "Flat 40% Off on All Men's Clothing",
    description: "Grab stylish menswear at amazing discounts!",
    banner: "https://via.placeholder.com/800x250?text=Menswear+40%25+Off",
    active: true,
  },
  {
    id: 2,
    title: "Buy 2 Get 1 Free on Women's Apparel",
    description: "Shop your favorite brands and save more!",
    banner: "https://via.placeholder.com/800x250?text=Buy+2+Get+1+Free",
    active: true,
  },
  {
    id: 3,
    title: "Up to 60% Off on Footwear",
    description: "Trending sneakers, heels, and loafers now on sale.",
    banner: "https://via.placeholder.com/800x250?text=Footwear+Sale",
    active: true,
  },
  {
    id: 4,
    title: "Free Delivery on Orders Above ₹999",
    description: "Enjoy free doorstep delivery for all prepaid orders above ₹999.",
    banner: "https://via.placeholder.com/800x250?text=Free+Delivery",
    active: true,
  },
];

// Routes
app.get("/", (req, res) => {
  res.send("✅ Fashion Store Offers API is running successfully!");
});

app.get("/offers", (req, res) => {
  res.json({ offers });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
