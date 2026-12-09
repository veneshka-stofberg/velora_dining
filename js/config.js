"use strict";

// VELORA STUDIO — PHASE 4 CLIENT CONFIGURATION
// Edit this file when adapting the website for a client.

const SITE_CONFIG = {
  restaurant: {
    name: "VELORA",
    subtitle: "DINING",
    fullName: "VELORA Dining",
    tagline: "WHERE EVERY MOMENT MATTERS.",
    city: "Johannesburg",
    established: "2026",
    heroEyebrow: "A CELEBRATION OF THE EXTRAORDINARY",
    heroLineOne: "Where Every",
    heroLineTwo: "Moment Matters.",
    heroAccent: "Moment",
    heroDescription:
      "An intimate journey through exceptional flavours, timeless elegance and the art of fine dining.",
    philosophyTitle:
      "Dining Is Not Simply Eating. It Is An Art.",
    philosophyAccent: "It Is An Art.",
    philosophyParagraphs: [
      "At VELORA, we believe that the most memorable experiences are created through the smallest details.",
      "From thoughtfully selected ingredients to a setting designed for connection, every element is an invitation to slow down and savour the moment."
    ],
    quote:
      "Every plate tells a story. Every evening creates a memory.",
    quoteAccent: "memory",
    experienceTitle: "An Evening To Remember.",
    experienceAccent: "Remember.",
    experienceDescription:
      "Whether celebrating a special occasion or simply enjoying the beauty of a shared meal, make it unforgettable."
  },

  branding: {
    background: "#10100e",
    backgroundSoft: "#191916",
    backgroundCard: "#22211d",
    gold: "#c7a674",
    goldLight: "#e5c99b",
    cream: "#f5eee3",
    muted: "#aaa59b",

    // "text" = name and subtitle from restaurant settings
    // "image" = logo.svg or the client's uploaded logo
    logoMode: "text",
    logo: "assets/logo/logo.svg",
    favicon: "assets/logo/favicon.svg"
  },

  contact: {
    address: "Johannesburg, South Africa",
    mapsUrl: "https://maps.google.com/?q=Johannesburg",
    phone: "",
    email: "",
    openingHours: "Tuesday – Sunday\n17:00 – 22:00"
  },

  social: {
    // Leave blank to hide a social link.
    instagram: "",
    facebook: "",
    tiktok: ""
  },

  reservations: {
    // Example: "27821234567"
    // Blank = safe demonstration mode.
    whatsapp: "",
    guestOptions: [1, 2, 3, 4, 5, 6, 7, 8],
    timeOptions: [
      "17:00", "17:30", "18:00",
      "18:30", "19:00", "19:30",
      "20:00", "20:30", "21:00"
    ],
    defaultTime: "19:00"
  },

  currency: "ZAR",

  images: {
    hero:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90",
    aboutMain:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85",
    aboutSmall:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=85",
    quote:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=85",
    experience:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1900&q=85"
  },

  gallery: [
    {
      title: "THE ATMOSPHERE",
      alt: "Elegant restaurant interior",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1300&q=85"
    },
    {
      title: "THE CUISINE",
      alt: "Gourmet cuisine",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=85"
    },
    {
      title: "THE EXPERIENCE",
      alt: "Warm restaurant atmosphere",
      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85"
    },
    {
      title: "THE DETAILS",
      alt: "Signature restaurant dish",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1100&q=85"
    },
    {
      title: "THE OCCASION",
      alt: "Fine dining table setting",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85"
    }
  ],

  // Elegant text-only menu: no menu images.
  menu: {
    starters: [
      {
        name: "Burrata & Heirloom Tomato",
        description:
          "Creamy burrata, heritage tomatoes, basil oil and aged balsamic.",
        price: 145
      },
      {
        name: "Seared Scallops",
        description:
          "Golden seared scallops, cauliflower purée and citrus butter.",
        price: 195
      },
      {
        name: "Garden Harvest",
        description:
          "Seasonal greens, roasted vegetables and house vinaigrette.",
        price: 125
      }
    ],
    mains: [
      {
        name: "Signature Beef Fillet",
        description:
          "Tender beef fillet, potato fondant, seasonal vegetables and red wine jus.",
        price: 345
      },
      {
        name: "Herb Roasted Chicken",
        description:
          "Free-range chicken, silky potato purée and herb-infused sauce.",
        price: 265
      },
      {
        name: "Pan-Seared Salmon",
        description:
          "Atlantic salmon, seasonal greens, lemon and delicate herb butter.",
        price: 315
      }
    ],
    desserts: [
      {
        name: "Chocolate Indulgence",
        description:
          "Rich chocolate creation with vanilla cream and dark chocolate.",
        price: 125
      },
      {
        name: "Classic Cheesecake",
        description:
          "Silky cheesecake, biscuit base and seasonal berry compote.",
        price: 115
      },
      {
        name: "Vanilla Panna Cotta",
        description:
          "Delicate vanilla cream with fresh fruit and berry sauce.",
        price: 110
      }
    ],
    drinks: [
      {
        name: "Signature Citrus Mocktail",
        description:
          "Fresh citrus, botanical syrup and sparkling soda.",
        price: 85
      },
      {
        name: "Berry Fizz",
        description:
          "Mixed berries, fresh mint and sparkling water.",
        price: 80
      },
      {
        name: "Artisan Coffee",
        description:
          "Freshly brewed premium coffee, served your way.",
        price: 55
      }
    ]
  },

  footer: {
    credit: "DEMO WEBSITE BY VELORA STUDIO"
  }
};
