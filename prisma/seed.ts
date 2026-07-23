/**
 * Database Seed Script
 *
 * Creates initial admin user, placeholder media assets, homepage images,
 * and product categories for the Surprise Gift website.
 *
 * Run with: npm run db:seed
 */

import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

// ─── Seed Data ────────────────────────────────────────────────────────────────

const ADMIN_EMAIL = "admin@surprisegift.com";
const ADMIN_PASSWORD = "admin123"; // Change in production!

const PLACEHOLDER_MEDIA = [
  {
    storageKey: "placeholder-hero-1.jpg",
    publicUrl: "/images/placeholders/hero-1.jpg",
    altText: "Gift display with plush toy and bag",
    mimeType: "image/jpeg",
    width: 1200,
    height: 675,
    sizeBytes: 150000,
  },
  {
    storageKey: "placeholder-hero-2.jpg",
    publicUrl: "/images/placeholders/hero-2.jpg",
    altText: "Collection of Chinese beauty products",
    mimeType: "image/jpeg",
    width: 1200,
    height: 675,
    sizeBytes: 140000,
  },
  {
    storageKey: "placeholder-hero-3.jpg",
    publicUrl: "/images/placeholders/hero-3.jpg",
    altText: "Fashion accessories from Chinese brands",
    mimeType: "image/jpeg",
    width: 1200,
    height: 675,
    sizeBytes: 160000,
  },
  {
    storageKey: "placeholder-cat-plush.jpg",
    publicUrl: "/images/placeholders/cat-plush.jpg",
    altText: "Plush toys and stuffed animals",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 100000,
  },
  {
    storageKey: "placeholder-cat-beauty.jpg",
    publicUrl: "/images/placeholders/cat-beauty.jpg",
    altText: "Beauty and skincare products",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 95000,
  },
  {
    storageKey: "placeholder-cat-fashion.jpg",
    publicUrl: "/images/placeholders/cat-fashion.jpg",
    altText: "Fashion and accessories",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 105000,
  },
  {
    storageKey: "placeholder-cat-electronics.jpg",
    publicUrl: "/images/placeholders/cat-electronics.jpg",
    altText: "Electronics and gadgets",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 90000,
  },
  {
    storageKey: "placeholder-cat-snacks.jpg",
    publicUrl: "/images/placeholders/cat-snacks.jpg",
    altText: "Snacks and food items",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 85000,
  },
  {
    storageKey: "placeholder-cat-flowers.jpg",
    publicUrl: "/images/placeholders/cat-flowers.jpg",
    altText: "Flowers and gifts",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 95000,
  },
  {
    storageKey: "placeholder-cat-home.jpg",
    publicUrl: "/images/placeholders/cat-home.jpg",
    altText: "Home and lifestyle products",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 88000,
  },
  {
    storageKey: "placeholder-cat-more.jpg",
    publicUrl: "/images/placeholders/cat-more.jpg",
    altText: "More categories available on request",
    mimeType: "image/jpeg",
    width: 800,
    height: 600,
    sizeBytes: 92000,
  },
];

const PRODUCT_CATEGORIES = [
  {
    title: "Plush Toys",
    description:
      "Cute stuffed animals, character plushies, and collectible soft toys from popular Chinese brands.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 0,
  },
  {
    title: "Jewelry & Accessories",
    description: "Earrings, necklaces, bracelets, hair accessories, and fashion jewelry from Chinese designers.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 1,
  },
  {
    title: "Beauty & Skincare",
    description: "Skincare, makeup, perfume, tools & beauty sets from Chinese and Asian beauty brands.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 2,
  },
  {
    title: "Snacks & Drinks",
    description: "Popular Chinese snacks, tea, milk tea, specialty drinks, and gourmet treats.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 3,
  },
  {
    title: "Flowers & Gifts",
    description: "Fresh flowers, gift sets, birthday surprises, cake & balloon combos, and thoughtful gift options.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 4,
  },
  {
    title: "Bags & Fashion",
    description: "Shoulder bags, tote bags, mini bags, hair clips, and fashion accessories.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 5,
  },
  {
    title: "Electronics & Gadgets",
    description: "Phone cases, earbuds cases, desk accessories, and cute tech gadgets.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 6,
  },
  {
    title: "Home & Lifestyle",
    description: "Ceramic mugs, stationery sets, room decor, and lifestyle products.",
    ctaLabel: "Ask on WeChat",
    sortOrder: 7,
  },
];

interface SeedProduct {
  title: string;
  description: string;
  referencePrice: string;
  platform: string;
  categoryIndex: number;
  sortOrder: number;
}

const PRODUCTS: SeedProduct[] = [
  // Plush Toys (categoryIndex: 0)
  {
    title: "Sanrio Cinnamoroll Plush",
    description: "Adorable Cinnamoroll plush toy from Sanrio. Soft and huggable, perfect for fans of all ages.",
    referencePrice: "From $18",
    platform: "Taobao",
    categoryIndex: 0,
    sortOrder: 0,
  },
  {
    title: "Labubu Pendant",
    description: "Popular Labubu character pendant from Pop Mart. Collectible designer toy with cute expression.",
    referencePrice: "From $35",
    platform: "Pop Mart / Taobao",
    categoryIndex: 0,
    sortOrder: 1,
  },
  {
    title: "Cute Bunny Plush",
    description: "Soft and fluffy bunny plush toy. Great gift for children and plush collectors.",
    referencePrice: "From $16",
    platform: "Tmall",
    categoryIndex: 0,
    sortOrder: 2,
  },

  // Jewelry & Accessories (categoryIndex: 1)
  {
    title: "Pearl Bow Earrings",
    description: "Elegant pearl bow earrings with delicate design. Perfect for everyday wear or special occasions.",
    referencePrice: "From $12",
    platform: "Taobao",
    categoryIndex: 1,
    sortOrder: 0,
  },
  {
    title: "Cute Phone Charm",
    description: "Kawaii phone charm with adorable character design. Adds personality to your phone.",
    referencePrice: "From $8",
    platform: "Xiaohongshu-inspired shop",
    categoryIndex: 1,
    sortOrder: 1,
  },
  {
    title: "Layered Necklace Set",
    description: "Trendy layered necklace set with multiple chains. Fashionable and versatile for any outfit.",
    referencePrice: "From $15",
    platform: "Tmall",
    categoryIndex: 1,
    sortOrder: 2,
  },

  // Beauty & Skincare (categoryIndex: 2)
  {
    title: "Chinese Beauty Gift Set",
    description: "Curated gift set featuring popular Chinese beauty products. Perfect introduction to Asian beauty.",
    referencePrice: "From $28",
    platform: "Tmall",
    categoryIndex: 2,
    sortOrder: 0,
  },
  {
    title: "Lip Tint Set",
    description: "Collection of beautiful lip tints in various shades. Long-lasting and moisturizing formula.",
    referencePrice: "From $16",
    platform: "Taobao",
    categoryIndex: 2,
    sortOrder: 1,
  },
  {
    title: "Sheet Mask Bundle",
    description: "Assorted sheet mask bundle with different ingredients. Great for skincare routine or gifting.",
    referencePrice: "From $12",
    platform: "JD.com",
    categoryIndex: 2,
    sortOrder: 2,
  },

  // Snacks & Drinks (categoryIndex: 3)
  {
    title: "Chinese Snack Box",
    description: "Assorted box of popular Chinese snacks. Great way to try different flavors and treats.",
    referencePrice: "From $25",
    platform: "Taobao",
    categoryIndex: 3,
    sortOrder: 0,
  },
  {
    title: "Milk Tea Powder Set",
    description: "Instant milk tea powder in various flavors. Enjoy authentic Chinese milk tea at home.",
    referencePrice: "From $18",
    platform: "Tmall",
    categoryIndex: 3,
    sortOrder: 1,
  },
  {
    title: "Limited Flavor Candy",
    description: "Special edition candy flavors only available in China. Unique taste experience.",
    referencePrice: "From $10",
    platform: "Taobao",
    categoryIndex: 3,
    sortOrder: 2,
  },

  // Flowers & Gifts (categoryIndex: 4)
  {
    title: "Birthday Flower Bouquet",
    description: "Beautiful fresh flower bouquet for birthday celebrations. Available for local delivery.",
    referencePrice: "Price varies",
    platform: "Local delivery",
    categoryIndex: 4,
    sortOrder: 0,
  },
  {
    title: "Cake & Balloon Set",
    description: "Birthday cake and balloon decoration set. Perfect surprise for special occasions.",
    referencePrice: "Price varies",
    platform: "Local delivery",
    categoryIndex: 4,
    sortOrder: 1,
  },
  {
    title: "Surprise Gift Box",
    description: "Curated surprise gift box with assorted items. Customizable based on preferences.",
    referencePrice: "From $30",
    platform: "Taobao / local delivery",
    categoryIndex: 4,
    sortOrder: 2,
  },

  // Bags & Fashion (categoryIndex: 5)
  {
    title: "Mini Shoulder Bag",
    description: "Stylish mini shoulder bag perfect for casual outings. Available in multiple colors.",
    referencePrice: "From $22",
    platform: "Taobao",
    categoryIndex: 5,
    sortOrder: 0,
  },
  {
    title: "Cute Tote Bag",
    description: "Adorable tote bag with kawaii design. Spacious and practical for everyday use.",
    referencePrice: "From $15",
    platform: "Tmall",
    categoryIndex: 5,
    sortOrder: 1,
  },
  {
    title: "Hair Clip Set",
    description: "Set of cute hair clips in various styles. Perfect for accessorizing any hairstyle.",
    referencePrice: "From $8",
    platform: "Taobao",
    categoryIndex: 5,
    sortOrder: 2,
  },

  // Electronics & Gadgets (categoryIndex: 6)
  {
    title: "Cute Phone Case",
    description: "Adorable phone case with kawaii design. Protects your phone while showing personality.",
    referencePrice: "From $9",
    platform: "Taobao",
    categoryIndex: 6,
    sortOrder: 0,
  },
  {
    title: "Earbuds Case",
    description: "Cute earbuds case with character design. Protects your earbuds in style.",
    referencePrice: "From $7",
    platform: "Tmall",
    categoryIndex: 6,
    sortOrder: 1,
  },
  {
    title: "Desk Phone Stand",
    description: "Practical desk phone stand with cute design. Perfect for video calls and watching content.",
    referencePrice: "From $10",
    platform: "JD.com",
    categoryIndex: 6,
    sortOrder: 2,
  },

  // Home & Lifestyle (categoryIndex: 7)
  {
    title: "Cute Ceramic Mug",
    description: "Adorable ceramic mug with kawaii design. Perfect for your morning coffee or tea.",
    referencePrice: "From $12",
    platform: "Taobao",
    categoryIndex: 7,
    sortOrder: 0,
  },
  {
    title: "Stationery Set",
    description: "Complete stationery set with cute designs. Includes pens, stickers, and more.",
    referencePrice: "From $10",
    platform: "Tmall",
    categoryIndex: 7,
    sortOrder: 1,
  },
  {
    title: "Room Decor Light",
    description: "Cute room decoration light with ambient glow. Creates cozy atmosphere in any room.",
    referencePrice: "From $16",
    platform: "Taobao",
    categoryIndex: 7,
    sortOrder: 2,
  },
];

// ─── Seed Function ────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Seeding database...");

  // 1. Create admin user
  console.log("  Creating admin user...");
  const passwordHash = await hash(ADMIN_PASSWORD, 12);
  const adminUser = await prisma.adminUser.upsert({
    where: { email: ADMIN_EMAIL },
    update: {
      passwordHash,
    },
    create: {
      email: ADMIN_EMAIL,
      passwordHash,
    },
  });
  console.log(`  ✓ Admin user: ${adminUser.email}`);

  // 2. Create placeholder media assets
  console.log("  Creating placeholder media assets...");
  const mediaAssets: Record<string, string> = {};

  for (const media of PLACEHOLDER_MEDIA) {
    const asset = await prisma.mediaAsset.upsert({
      where: { storageKey: media.storageKey },
      update: {},
      create: media,
    });
    mediaAssets[media.storageKey] = asset.id;
  }
  console.log(`  ✓ ${Object.keys(mediaAssets).length} media assets created`);

  // 3. Create homepage images
  console.log("  Creating homepage images...");
  const homepageImageData = [
    { title: "Gift Display", altText: "Gift display with plush toy and bag", sortOrder: 0, mediaKey: "placeholder-hero-1.jpg" },
    { title: "Beauty Products", altText: "Collection of Chinese beauty products", sortOrder: 1, mediaKey: "placeholder-hero-2.jpg" },
    { title: "Fashion Finds", altText: "Fashion accessories from Chinese brands", sortOrder: 2, mediaKey: "placeholder-hero-3.jpg" },
  ];

  for (const img of homepageImageData) {
    await prisma.homepageImage.upsert({
      where: { id: `seed-homepage-${img.sortOrder}` },
      update: {},
      create: {
        id: `seed-homepage-${img.sortOrder}`,
        mediaAssetId: mediaAssets[img.mediaKey],
        title: img.title,
        altText: img.altText,
        sortOrder: img.sortOrder,
        isActive: true,
      },
    });
  }
  console.log(`  ✓ ${homepageImageData.length} homepage images created`);

  // 4. Create product categories
  console.log("  Creating product categories...");
  const mediaKeys = [
    "placeholder-cat-plush.jpg",
    "placeholder-cat-beauty.jpg",
    "placeholder-cat-fashion.jpg",
    "placeholder-cat-electronics.jpg",
    "placeholder-cat-snacks.jpg",
    "placeholder-cat-flowers.jpg",
    "placeholder-cat-home.jpg",
    "placeholder-cat-more.jpg",
  ];

  for (let i = 0; i < PRODUCT_CATEGORIES.length; i++) {
    const cat = PRODUCT_CATEGORIES[i];
    await prisma.productCategory.upsert({
      where: { id: `seed-cat-${i}` },
      update: {},
      create: {
        id: `seed-cat-${i}`,
        mediaAssetId: mediaAssets[mediaKeys[i]],
        title: cat.title,
        description: cat.description,
        ctaLabel: cat.ctaLabel,
        sortOrder: cat.sortOrder,
        isActive: true,
      },
    });
  }
  console.log(`  ✓ ${PRODUCT_CATEGORIES.length} product categories created`);

  // 5. Create products
  console.log("  Creating products...");
  for (let i = 0; i < PRODUCTS.length; i++) {
    const prod = PRODUCTS[i];
    const categoryId = `seed-cat-${prod.categoryIndex}`;
    const mediaKey = mediaKeys[prod.categoryIndex]; // Use category image as placeholder

    await prisma.product.upsert({
      where: { id: `seed-product-${i}` },
      update: {},
      create: {
        id: `seed-product-${i}`,
        categoryId,
        mediaAssetId: mediaAssets[mediaKey],
        title: prod.title,
        description: prod.description,
        referencePrice: prod.referencePrice,
        platform: prod.platform,
        sortOrder: prod.sortOrder,
        isActive: true,
      },
    });
  }
  console.log(`  ✓ ${PRODUCTS.length} products created`);

  console.log("✅ Seed complete!");
  console.log(`\nAdmin credentials:\n  Email: ${ADMIN_EMAIL}\n  Password: ${ADMIN_PASSWORD}`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
