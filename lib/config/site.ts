/**
 * Site Configuration
 *
 * Central configuration for site-wide constants.
 * Environment-specific values should come from env vars.
 */

export const siteConfig = {
  name: "Surprise Gift",
  description:
    "Surprise Gift helps you buy products, gifts, and hard-to-find items from Chinese platforms like Taobao, Tmall, JD.com, Xiaohongshu-inspired shops, and more. Send a link or screenshot on WeChat and get a personal quote.",
  title: "Surprise Gift | Buy from Taobao, Tmall & Chinese Platforms with Help",
  keywords: [
    "buy from Taobao in USA",
    "Taobao shopping agent",
    "personal shopper China",
    "Chinese shopping assistant",
    "China gift delivery service",
    "Taobao agent PayPal",
  ],

  /** WeChat contact information */
  wechat: {
    id: "15093316874",
    qrImagePath: "/images/wechat-qr.png",
  },

  /** Public-facing routes */
  routes: {
    home: "/",
    thingsICanBuy: "/things-i-can-buy",
    contact: "/contact",
  },

  /** Admin routes (not in public navigation) */
  adminRoutes: {
    login: "/admin",
    dashboard: "/admin/dashboard",
  },

  /** CTA labels */
  cta: {
    addOnWechat: "Add me on WeChat",
    sendProductLink: "Send me a product link",
    seeWhatICanBuy: "See what I can buy",
    askOnWechat: "Ask on WeChat",
    copyWechatId: "Copy WeChat ID",
    copied: "Copied!",
  },

  /** Hero content */
  hero: {
    title: "Buy from Chinese platforms with help from a real person.",
    subtitle:
      "I help you purchase items from Taobao, Tmall, JD.com, Xiaohongshu-inspired shops, local delivery apps, and other Chinese platforms. Send me a link or screenshot on WeChat, and I'll help confirm price, availability, payment, and shipping.",
  },

  /** How it works steps */
  howItWorks: [
    { step: 1, title: "Send me a link or screenshot", description: "Find a product on any Chinese platform and share it with me on WeChat." },
    { step: 2, title: "I check the details", description: "I confirm price, availability, sizing, colors, and shipping options." },
    { step: 3, title: "Pay through PayPal", description: "Settle the product cost, service fee, and shipping through PayPal." },
    { step: 4, title: "I buy and update you", description: "I purchase the item and keep you updated on the status." },
  ],

  /** PayPal boundary copy */
  paypal: {
    note: "Product cost, service fee, and shipping fee are settled through PayPal.",
    boundary:
      "PayPal is used only to settle product-related purchase requests. We do not offer money transfer or currency exchange services.",
  },

  /** Supported platforms */
  supportedPlatforms: [
    "Taobao",
    "Tmall",
    "JD.com",
    "Xiaohongshu-inspired shops",
    "Pinduoduo (when suitable)",
    "Chinese brand stores",
    "Local delivery (when available)",
    "Other manually verified Chinese websites or sellers",
  ],

  /** Not supported items */
  notSupported: [
    "Xianyu",
    "High-risk luxury authentication",
    "Restricted or prohibited goods",
    "Non-shippable items",
    "Items requiring Chinese ID or real-name verification",
  ],

  /** FAQ items for contact page */
  faq: [
    {
      question: "What information should I provide?",
      answer:
        "Please send me the product link or screenshot, along with size/color/quantity preferences, your budget, destination country or city, and any gift message or delivery timing needs.",
    },
    {
      question: "How do you help me buy items?",
      answer:
        "I help you purchase items from Chinese platforms like Taobao, Tmall, JD.com, and more. You send me a link or screenshot on WeChat, and I'll confirm price, availability, sizing, and shipping options for you.",
    },
    {
      question: "How do I pay?",
      answer:
        "All payments are settled through PayPal. This covers the product cost, my service fee, and shipping. I do not offer money transfer, currency exchange, or remittance services.",
    },
    {
      question: "How long does it take?",
      answer:
        "It depends on the product and shipping method. After you send me a link, I'll check details and give you a timeline. Domestic Chinese shipping is usually 2-5 days, and international shipping varies by method.",
    },
    {
      question: "What if the item is out of stock?",
      answer:
        "If an item is out of stock, I'll let you know and can help you find similar alternatives from other sellers or platforms.",
    },
    {
      question: "Do you provide money transfer or currency exchange?",
      answer:
        "No. PayPal is used only to settle product-related purchase requests. I do not offer money transfer, currency exchange, remittance, or standalone cash transfer services.",
    },
  ],

  /** What to send checklist for contact page */
  whatToSend: [
    "Product link or screenshot",
    "Size, color, quantity, and budget",
    "Destination country or city",
    "Any gift message or delivery timing",
  ],
} as const;
