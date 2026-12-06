import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultHome, defaultPages, defaultStore } from "../src/lib/settings";

const prisma = new PrismaClient();

const img = (name: string) => `/images/products/${name}.jpg`;

const sizeSets: Record<string, number[]> = {
  "XS,S,M,L,XL": [2, 4, 3, 2, 1],
  "S,M,L,XL": [3, 5, 4, 2],
  "M,L,XL,XXL": [2, 3, 2, 1],
  "30,32,34,36": [3, 4, 2, 1],
};

type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  condition: string;
  category: string;
  brand?: string;
  color?: string;
  style?: string;
  tags: string;
  featured?: boolean;
  sizeMode: "NONE" | "SINGLE" | "MULTIPLE";
  sizes?: string;
  stock: number;
  sku?: string;
  images: { name: string; alt: string }[];
  publishedDaysAgo: number;
  collections?: string[];
};

const products: SeedProduct[] = [
  {
    name: "PURE ORIGINAL Graphic Tee",
    slug: "pure-original-graphic-tee",
    description:
      "The one that started it. Heavyweight cream cotton with a bold blue hand-drawn print. Boxy vintage fit with a worn-in feel — the kind of tee that gets better the more you wear it. Minor fading on the shoulder, no holes or stains.",
    price: 8500,
    compareAtPrice: 12000,
    condition: "Excellent",
    category: "t-shirts",
    brand: "PURE ORIGINAL",
    color: "Cream",
    style: "Streetwear",
    tags: "new,featured,graphic,printed,oversized",
    featured: true,
    sizeMode: "MULTIPLE",
    sizes: "S,M,L,XL",
    stock: 14,
    sku: "PO-TEE-001",
    images: [
      { name: "tee-original", alt: "Cream PURE ORIGINAL graphic tee" },
      { name: "tee-black-model", alt: "Graphic tee worn on model" },
    ],
    publishedDaysAgo: 2,
    collections: ["curated-drops", "vintage-picks"],
  },
  {
    name: "Faded Black Graphic Tee",
    slug: "faded-black-graphic-tee",
    description:
      "Soft, sun-faded black tee with a large skeletal hand graphic. Perfectly broken in with a relaxed drape. A true one-off vintage find.",
    price: 6500,
    condition: "Very good",
    category: "t-shirts",
    color: "Black",
    style: "Grunge",
    tags: "vintage,graphic,black",
    featured: true,
    sizeMode: "MULTIPLE",
    sizes: "S,M,L,XL",
    stock: 12,
    images: [
      { name: "tee-black-model", alt: "Faded black graphic tee on model" },
      { name: "tee-black-hat", alt: "Black tee styled with bucket hat" },
    ],
    publishedDaysAgo: 4,
    collections: ["vintage-picks"],
  },
  {
    name: "Heavyweight White Tee",
    slug: "heavyweight-white-tee",
    description:
      "A proper blank. Thick, structured cotton with a clean boxy cut. Easy layer, easy staple. Small mark on the inner collar, otherwiseExcellent condition.",
    price: 5500,
    condition: "Excellent",
    category: "t-shirts",
    color: "White",
    tags: "basics,new,white",
    sizeMode: "MULTIPLE",
    sizes: "XS,S,M,L,XL",
    stock: 12,
    images: [
      { name: "tee-white", alt: "Heavyweight white t-shirt" },
      { name: "tees-folded", alt: "Folded t-shirts in neutral colours" },
    ],
    publishedDaysAgo: 1,
  },
  {
    name: "Colour Block Tee Pack",
    slug: "colour-block-tee-pack",
    description: "A hand-picked bundle of four folded tees in a mix of worn-in colours.",
    price: 7500,
    condition: "Good",
    category: "t-shirts",
    tags: "bundle,rare",
    sizeMode: "NONE",
    stock: 0,
    images: [{ name: "tees-folded", alt: "Folded colour block tees" }],
    publishedDaysAgo: 20,
  },
  {
    name: "Vintage Wash Grey Hoodie",
    slug: "vintage-wash-grey-hoodie",
    description:
      "Heavy grey hoodie with a perfectly faded wash and a roomy hood. Cosy, durable and effortlessly throw-on. Drawstrings intact, no pilling.",
    price: 14500,
    condition: "Very good",
    category: "hoodies-sweatshirts",
    color: "Grey",
    style: "Athleisure",
    tags: "new,hoodie,grey,oversized",
    featured: true,
    sizeMode: "MULTIPLE",
    sizes: "S,M,L,XL",
    stock: 14,
    images: [{ name: "hoodie-grey", alt: "Vintage wash grey hoodie" }],
    publishedDaysAgo: 3,
    collections: ["curated-drops"],
  },
  {
    name: "Classic Denim Jacket",
    slug: "classic-denim-jacket",
    description:
      "Timeless mid-wash denim jacket with a boxy cut and brass buttons. The perfect layer over a tee. Light natural fading, no damage.",
    price: 22000,
    compareAtPrice: 28000,
    condition: "Excellent",
    category: "jackets",
    brand: "Levi's",
    color: "Blue",
    style: "Classic",
    tags: "featured,denim,jacket,vintage",
    featured: true,
    sizeMode: "MULTIPLE",
    sizes: "S,M,L,XL",
    stock: 14,
    sku: "PO-JKT-010",
    images: [
      { name: "denim-jacket-model", alt: "Classic blue denim jacket on model" },
      { name: "jeans-rack", alt: "Denim selection on rack" },
    ],
    publishedDaysAgo: 6,
    collections: ["curated-drops", "vintage-picks"],
  },
  {
    name: "Tan Bomber Jacket",
    slug: "tan-bomber-jacket",
    description:
      "Warm tan bomber with ribbed cuffs and a clean frontal zip. Lightweight enough for layering, sharp enough on its own.",
    price: 19500,
    condition: "Very good",
    category: "jackets",
    color: "Tan",
    style: "Retro",
    tags: "bomber,retro,jacket",
    sizeMode: "MULTIPLE",
    sizes: "M,L,XL",
    stock: 8,
    images: [{ name: "bomber-tan", alt: "Tan vintage bomber jacket" }],
    publishedDaysAgo: 8,
  },
  {
    name: "Black Leather Biker Jacket",
    slug: "black-leather-biker-jacket",
    description:
      "A proper biker jacket in worn black leather with silver hardware. Heavy, structured and full of attitude. Natural creasing throughout — exactly what you want.",
    price: 28000,
    condition: "Very good",
    category: "jackets",
    color: "Black",
    style: "Biker",
    tags: "rare,featured,leather,jacket",
    featured: true,
    sizeMode: "MULTIPLE",
    sizes: "M,L,XL",
    stock: 8,
    images: [
      { name: "leather-jacket", alt: "Black leather biker jacket" },
      { name: "leather-jacket-2", alt: "Leather jacket detail" },
    ],
    publishedDaysAgo: 10,
    collections: ["curated-drops"],
  },
  {
    name: "Straight Fit Black Denim",
    slug: "straight-fit-black-denim",
    description:
      "Clean straight-leg black jeans with a bit of stretch. A wardrobe workhorse in solid condition with no fading at the knees.",
    price: 12000,
    condition: "Excellent",
    category: "jeans",
    brand: "Levi's",
    color: "Black",
    tags: "denim,jeans,black",
    sizeMode: "MULTIPLE",
    sizes: "30,32,34,36",
    stock: 10,
    images: [
      { name: "jeans-folded", alt: "Folded black denim jeans" },
      { name: "jeans-rack", alt: "Denim jeans on a rack" },
    ],
    publishedDaysAgo: 5,
  },
  {
    name: "Blue Vintage Denim",
    slug: "blue-vintage-denim",
    description:
      "Mid-blue vintage denim with a comfortable straight fit and authentic wear patterns. Loved-in but with plenty of life left.",
    price: 11500,
    condition: "Good",
    category: "jeans",
    color: "Blue",
    tags: "vintage,denim,jeans",
    sizeMode: "MULTIPLE",
    sizes: "30,32,34",
    stock: 9,
    images: [{ name: "jeans-rack", alt: "Blue vintage denim jeans" }],
    publishedDaysAgo: 12,
  },
  {
    name: "Vintage Oxford Shirt",
    slug: "vintage-oxford-shirt",
    description:
      "Crisp white oxford shirt with a relaxed vintage cut. Works open over a tee or buttoned up. Tiny mark near the hem, otherwise clean.",
    price: 9000,
    condition: "Very good",
    category: "shirts",
    color: "White",
    style: "Classic",
    tags: "shirt,oxford,classic",
    sizeMode: "MULTIPLE",
    sizes: "S,M,L,XL",
    stock: 12,
    images: [
      { name: "shirt-white-tie", alt: "Vintage white Oxford shirt" },
      { name: "rack-neutral", alt: "Neutral shirts on rack" },
    ],
    publishedDaysAgo: 7,
  },
  {
    name: "Pink Cotton Joggers",
    slug: "pink-cotton-joggers",
    description:
      "Soft rose-pink joggers with an tapered leg and elastic waist. A relaxed pop of colour for everyday wear.",
    price: 10500,
    condition: "Excellent",
    category: "pants",
    color: "Pink",
    tags: "joggers,pants,new",
    sizeMode: "MULTIPLE",
    sizes: "S,M,L",
    stock: 7,
    images: [{ name: "joggers-pink", alt: "Pink cotton joggers" }],
    publishedDaysAgo: 2,
  },
  {
    name: "Yellow Tracksuit Set",
    slug: "yellow-tracksuit-set",
    description:
      "Full vintage tracksuit in bold mustard yellow. Jacket and trousers sold together as a one-off set. Statement piece, impossible to find twice.",
    price: 18000,
    condition: "Very good",
    category: "other",
    color: "Yellow",
    style: "Retro",
    tags: "rare,one-of-one,tracksuit,featured",
    featured: true,
    sizeMode: "SINGLE",
    sizes: "ONE SIZE",
    stock: 1,
    sku: "PO-ONE-013",
    images: [{ name: "tracksuit-yellow", alt: "Mustard yellow vintage tracksuit" }],
    publishedDaysAgo: 1,
    collections: ["curated-drops", "vintage-picks"],
  },
  {
    name: "Grey Vintage Cap",
    slug: "grey-vintage-cap",
    description:
      "Washed charcoal cap with a curved brim and adjustable strap. Nicely worn in, no marks.",
    price: 4500,
    condition: "Very good",
    category: "accessories",
    color: "Grey",
    tags: "cap,accessory,new",
    sizeMode: "NONE",
    stock: 3,
    images: [{ name: "cap-grey", alt: "Grey vintage baseball cap" }],
    publishedDaysAgo: 3,
  },
  {
    name: "Red Leather Handbag",
    slug: "red-leather-handbag",
    description:
      "Structured red leather handbag with a short handle and metal clasp. A true one-off accessory — there is only one.",
    price: 13500,
    condition: "Excellent",
    category: "accessories",
    color: "Red",
    tags: "rare,one-of-one,bag",
    sizeMode: "NONE",
    stock: 1,
    images: [{ name: "handbag-red", alt: "Red vintage leather handbag" }],
    publishedDaysAgo: 9,
    collections: ["vintage-picks"],
  },
  {
    name: "Canvas Daypack",
    slug: "canvas-daypack",
    description:
      "Dark canvas backpack with tan leather straps. Roomy, sturdy and ageing beautifully. Sold out — another one may turn up.",
    price: 11000,
    condition: "Good",
    category: "accessories",
    color: "Black",
    tags: "backpack,accessory",
    sizeMode: "NONE",
    stock: 0,
    images: [{ name: "backpack", alt: "Canvas and leather daypack" }],
    publishedDaysAgo: 30,
  },
  {
    name: "Neutral Rack Bundle",
    slug: "neutral-rack-bundle",
    description: "A mixed bundle of neutral-toned secondhand pieces, hand-picked as a set.",
    price: 16000,
    condition: "Good",
    category: "other",
    tags: "bundle,rare",
    sizeMode: "NONE",
    stock: 0,
    images: [{ name: "rack-neutral", alt: "Neutral clothing rack" }],
    publishedDaysAgo: 26,
  },
];

const categories = [
  { name: "T-shirts", slug: "t-shirts", description: "Graphic tees, blanks and everything in between.", image: "tees-folded", sortOrder: 1 },
  { name: "Hoodies & Sweatshirts", slug: "hoodies-sweatshirts", description: "Heavy layers for off-duty days.", image: "hoodie-grey", sortOrder: 2 },
  { name: "Jackets", slug: "jackets", description: "Denim, leather, bombers and outerwear with character.", image: "denim-jacket-model", sortOrder: 3 },
  { name: "Pants", slug: "pants", description: "Everyday trousers and joggers.", image: "joggers-pink", sortOrder: 4 },
  { name: "Jeans", slug: "jeans", description: "Vintage denim in every wash and fit.", image: "jeans-rack", sortOrder: 5 },
  { name: "Shirts", slug: "shirts", description: "Button-ups with a past.", image: "rack-neutral", sortOrder: 6 },
  { name: "Accessories", slug: "accessories", description: "Caps, bags and the finishing touches.", image: "cap-grey", sortOrder: 7 },
  { name: "Other / Miscellaneous", slug: "other", description: "Odd finds and one-off sets.", image: "tracksuit-yellow", sortOrder: 8 },
];

async function main() {
  console.log("Seeding pure_original…");

  await prisma.orderStatusEvent.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.stockAdjustment.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.collectionProduct.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.discount.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.address.deleteMany();
  await prisma.adminLog.deleteMany();
  await prisma.user.deleteMany();

  const ownerHash = await bcrypt.hash("admin12345", 12);
  const customerHash = await bcrypt.hash("demo12345", 12);

  const owner = await prisma.user.create({
    data: { name: "Store Owner", email: "owner@pureoriginal.store", passwordHash: ownerHash, role: "OWNER" },
  });
  await prisma.user.create({
    data: { name: "Demo Customer", email: "demo@pureoriginal.store", passwordHash: customerHash, role: "CUSTOMER", phone: "+216 55 000 000" },
  });
  await prisma.user.create({
    data: { name: "Nina Benali", email: "nina@example.com", passwordHash: customerHash, role: "CUSTOMER", phone: "+216 55 123 456" },
  });
  await prisma.user.create({
    data: { name: "Karim Slim", email: "karim@example.com", passwordHash: customerHash, role: "CUSTOMER", phone: "+216 55 987 654" },
  });

  const categoryMap = new Map<string, string>();
  for (const category of categories) {
    const created = await prisma.category.create({
      data: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        imageUrl: img(category.image),
        sortOrder: category.sortOrder,
        isActive: true,
      },
    });
    categoryMap.set(category.slug, created.id);
  }

  const collections = [
    { name: "Curated Drops", slug: "curated-drops", description: "The pieces we hand-picked for this drop.", image: "denim-jacket-model", sortOrder: 1 },
    { name: "Vintage Picks", slug: "vintage-picks", description: "Proper vintage, chosen for character.", image: "tee-original", sortOrder: 2 },
  ];
  const collectionMap = new Map<string, string>();
  for (const collection of collections) {
    const created = await prisma.collection.create({
      data: {
        name: collection.name,
        slug: collection.slug,
        description: collection.description,
        imageUrl: img(collection.image),
        sortOrder: collection.sortOrder,
        isActive: true,
      },
    });
    collectionMap.set(collection.slug, created.id);
  }

  const productMap = new Map<string, { id: string; name: string; price: number; image: string; sizeMode: string; variantIds: string[] }>();

  for (const item of products) {
    const publishedAt = new Date(Date.now() - item.publishedDaysAgo * 86400000);
    const product = await prisma.product.create({
      data: {
        name: item.name,
        slug: item.slug,
        description: item.description,
        price: item.price,
        compareAtPrice: item.compareAtPrice ?? null,
        condition: item.condition,
        brand: item.brand ?? null,
        color: item.color ?? null,
        style: item.style ?? null,
        tags: item.tags,
        categoryId: categoryMap.get(item.category) ?? null,
        status: "PUBLISHED",
        featured: item.featured ?? false,
        sizeMode: item.sizeMode,
        stockQuantity: item.stock,
        sku: item.sku ?? null,
        lowStockThreshold: 3,
        createdAt: publishedAt,
        publishedAt,
        images: {
          create: item.images.map((image, index) => ({
            imageUrl: img(image.name),
            altText: image.alt,
            sortOrder: index,
            isPrimary: index === 0,
          })),
        },
      },
    });

    const variantIds: string[] = [];
    if (item.sizeMode !== "NONE" && item.sizes) {
      const names = item.sizes.split(",");
      const counts = sizeSets[item.sizes] ?? names.map(() => Math.max(1, Math.floor(item.stock / names.length)));
      for (let i = 0; i < names.length; i += 1) {
        const variant = await prisma.productVariant.create({
          data: {
            productId: product.id,
            name: names[i],
            stockQuantity: counts[i] ?? 0,
            sku: `${item.sku ?? product.id.slice(-4)}-${names[i]}`,
            sortOrder: i,
          },
        });
        variantIds.push(variant.id);
      }
    }

    for (const slug of item.collections ?? []) {
      await prisma.collectionProduct.create({
        data: { collectionId: collectionMap.get(slug)!, productId: product.id },
      });
    }

    productMap.set(item.slug, {
      id: product.id,
      name: product.name,
      price: product.price,
      image: img(item.images[0].name),
      sizeMode: product.sizeMode,
      variantIds,
    });
  }

  const customers = await prisma.user.findMany({ where: { role: "CUSTOMER" } });
  const orderSeeds = [
    { number: "PO-DEMO-001", status: "PENDING", payment: "COD", days: 0, customer: 0, items: ["pure-original-graphic-tee", "grey-vintage-cap"] },
    { number: "PO-DEMO-002", status: "CONFIRMED", payment: "COD", days: 1, customer: 1, items: ["classic-denim-jacket"] },
    { number: "PO-DEMO-003", status: "PROCESSING", payment: "COD", days: 2, customer: 2, items: ["faded-black-graphic-tee", "straight-fit-black-denim"] },
    { number: "PO-DEMO-004", status: "SHIPPED", payment: "COD", days: 4, customer: 0, items: ["black-leather-biker-jacket"] },
    { number: "PO-DEMO-005", status: "DELIVERED", payment: "COD", days: 8, customer: 1, items: ["vintage-wash-grey-hoodie", "grey-vintage-cap"] },
    { number: "PO-DEMO-006", status: "CANCELLED", payment: "COD", days: 12, customer: 2, items: ["tan-bomber-jacket"] },
  ];

  for (const seed of orderSeeds) {
    const customer = customers[seed.customer];
    const chosen = seed.items.map((slug) => productMap.get(slug)!).filter(Boolean);
    const subtotal = chosen.reduce((sum, product) => sum + product.price, 0);
    const shipping = 800;
    const grandTotal = subtotal + shipping;
    const createdAt = new Date(Date.now() - seed.days * 86400000);

    const order = await prisma.order.create({
      data: {
        orderNumber: seed.number,
        userId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone ?? "+216 55 000 000",
        shippingAddress: "12 Rue de la Medina, 1000 Tunis, Tunisia",
        subtotal,
        shippingCost: shipping,
        discountTotal: 0,
        grandTotal,
        currency: "TND",
        paymentMethod: seed.payment,
        paymentStatus: "PENDING",
        orderStatus: seed.status,
        createdAt,
        updatedAt: createdAt,
        items: {
          create: chosen.map((product, index) => ({
            productId: product.id,
            productNameSnapshot: product.name,
            productImageSnapshot: product.image,
            variantNameSnapshot: product.sizeMode === "MULTIPLE" ? (index === 0 ? "M" : "32") : null,
            unitPrice: product.price,
            quantity: 1,
            lineTotal: product.price,
          })),
        },
        statusHistory: {
          create: [
            { fromStatus: null, toStatus: "PENDING", note: "Order placed", createdAt },
            ...(seed.status !== "PENDING"
              ? [{ fromStatus: "PENDING", toStatus: seed.status, note: "Updated by admin", createdAt }]
              : []),
          ],
        },
      },
    });

    await prisma.adminLog.create({
      data: { adminId: owner.id, action: "ORDER_STATUS", entity: "Order", entityId: order.id, details: `Seeded status ${seed.status}` },
    });
  }

  await prisma.discount.createMany({
    data: [
      { code: "WELCOME10", description: "10% off your first order", type: "PERCENTAGE", value: 10, minimumOrderValue: 0, isActive: true },
      { code: "VINTAGE15", description: "15% off orders over 100 DT", type: "PERCENTAGE", value: 15, minimumOrderValue: 10000, usageLimit: 100, isActive: true },
      { code: "FLAT5", description: "5 DT off", type: "FIXED", value: 500, minimumOrderValue: 5000, isActive: true },
    ],
  });

  await prisma.contactMessage.createMany({
    data: [
      { name: "Sofia M.", email: "sofia@example.com", subject: "Sizing question", message: "Hi! Do you have measurements for the denim jacket in size M?", status: "NEW" },
      { name: "Ali B.", email: "ali@example.com", subject: "Delivery", message: "Can I collect my order in person?", status: "READ" },
    ],
  });

  await prisma.setting.createMany({
    data: [
      { key: "store", value: JSON.stringify(defaultStore), group: "general" },
      { key: "home", value: JSON.stringify(defaultHome), group: "content" },
      { key: "pages", value: JSON.stringify(defaultPages), group: "content" },
    ],
  });

  console.log(`Seeded ${products.length} products, ${categories.length} categories, ${orderSeeds.length} orders.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
