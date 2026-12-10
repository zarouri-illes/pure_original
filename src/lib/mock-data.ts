export type Category = { id: string; name: string; slug: string; description: string | null; imageUrl: string | null; sortOrder: number; isActive: boolean; _count?: { products: number } };
export type Collection = { id: string; name: string; slug: string; description: string | null; imageUrl: string | null; sortOrder: number; isActive: boolean };
export type ProductImage = { id: string; imageUrl: string; altText: string | null; sortOrder: number; isPrimary: boolean };
export type Variant = { id: string; productId: string; name: string; sku: string | null; priceOverride: number | null; stockQuantity: number; sortOrder: number; isActive: boolean };
export type Product = {
  id: string; name: string; slug: string; description: string; categoryId: string | null; price: number; compareAtPrice: number | null;
  sku: string | null; stockQuantity: number; lowStockThreshold: number; sizeMode: "NONE" | "SINGLE" | "MULTIPLE"; singleSize: string | null;
  condition: string; brand: string | null; color: string | null; material: string | null; measurements: string | null; era: string | null; careNotes: string | null;
  status: "PUBLISHED" | "DRAFT" | "HIDDEN"; featured: boolean; tags: string; createdAt: string; updatedAt: string; publishedAt: string | null;
  category: Category | null; images: ProductImage[]; variants: Variant[];
};

const cats: Category[] = [
  { id:"c1", name:"T-shirts", slug:"t-shirts", description:"Graphic tees, blanks, and everyday staples.", imageUrl:"/images/products/tees-folded.jpg", sortOrder:1, isActive:true, _count:{products:5} },
  { id:"c2", name:"Jeans", slug:"jeans", description:"Denim with character.", imageUrl:"/images/products/jeans-rack.jpg", sortOrder:2, isActive:true, _count:{products:2} },
  { id:"c3", name:"Jackets", slug:"jackets", description:"Layers that make the outfit.", imageUrl:"/images/products/leather-jacket.jpg", sortOrder:3, isActive:true, _count:{products:3} },
  { id:"c4", name:"Hoodies", slug:"hoodies", description:"Comfort pieces with edge.", imageUrl:"/images/products/hoodie-grey.jpg", sortOrder:4, isActive:true, _count:{products:2} },
  { id:"c5", name:"Shirts", slug:"shirts", description:"Button-ups, prints, and clean finds.", imageUrl:"/images/products/shirt-white-tie.jpg", sortOrder:5, isActive:true, _count:{products:2} },
  { id:"c6", name:"Accessories", slug:"accessories", description:"The final detail.", imageUrl:"/images/products/accessories-flatlay.jpg", sortOrder:6, isActive:true, _count:{products:3} },
];

export const mockCategories = cats;
export const mockCollections: Collection[] = [
  { id:"col1", name:"New Arrivals", slug:"new-arrivals", description:"Freshly picked pieces, just landed.", imageUrl:"/images/products/rack-neutral.jpg", sortOrder:1, isActive:true },
  { id:"col2", name:"Curated Drops", slug:"curated-drops", description:"The best of the rack, hand-selected.", imageUrl:"/images/products/bags-flatlay.jpg", sortOrder:2, isActive:true },
  { id:"col3", name:"One of One", slug:"one-of-one", description:"Single pieces. No repeats.", imageUrl:"/images/products/leather-jacket-2.jpg", sortOrder:3, isActive:true },
];

function p(o: Omit<Product, "images"|"variants"|"category"|"categoryId"> & {images:string[]; variants?: Omit<Variant,"productId">[]; categorySlug?: string|null}): Product {
  const {images, variants=[], categorySlug, ...rest} = o;
  const category = cats.find(c=>c.slug===categorySlug) ?? null;
  const wornInNote = " Pre-worn, already broken in, and professionally washed — arrives feeling brand new, ready to wear.";
  return {
    ...rest,
    description: rest.description.endsWith("brand new, ready to wear.") ? rest.description : `${rest.description}${wornInNote}`,
    categoryId: category?.id ?? null,
    category,
    images: images.map((url,i)=>({id:`${rest.id}-img-${i}`, imageUrl:url, altText:rest.name, sortOrder:i, isPrimary:i===0})),
    variants: variants.map(v=>({...v, productId:rest.id})),
  };
}

export const mockProducts: Product[] = [
  p({id:"p1",name:"Pure Original Graphic Tee",slug:"pure-original-graphic-tee",description:"A hand-picked graphic tee with a bold front print. Soft worn-in cotton feel with that real vintage drape. The kind of piece that already feels like yours.",categorySlug:"t-shirts",price:6900,compareAtPrice:8900,sku:"PO-TEE-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Pure Original",color:"White",material:"Cotton",measurements:"Pit to pit 52cm / Length 70cm",era:"2010s",careNotes:"Wash cold, inside out.",status:"PUBLISHED",featured:true,tags:"graphic,logo,staple",createdAt:"2026-01-01",updatedAt:"2026-01-01",publishedAt:"2026-01-01",images:["/images/products/tee-original.jpg","/images/products/tee-white.jpg","/images/products/tees-folded.jpg"],variants:[
    {id:"v1a",name:"S",sku:"PO-TEE-001-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v1b",name:"M",sku:"PO-TEE-001-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v1c",name:"L",sku:"PO-TEE-001-L",priceOverride:null,stockQuantity:1,sortOrder:3,isActive:true},
    {id:"v1d",name:"XL",sku:"PO-TEE-001-XL",priceOverride:null,stockQuantity:0,sortOrder:4,isActive:true},
  ]}),
  p({id:"p2",name:"Washed Black Statement Tee",slug:"washed-black-statement-tee",description:"Faded black tee with a lived-in wash and easy oversized feel. The graphic has that naturally cracked look you can't fake.",categorySlug:"t-shirts",price:5900,compareAtPrice:null,sku:"PO-TEE-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Vintage",color:"Black",material:"Cotton",measurements:"Pit to pit 55cm / Length 72cm",era:"2000s",careNotes:"Wash cold.",status:"PUBLISHED",featured:true,tags:"black,graphic,vintage",createdAt:"2026-01-02",updatedAt:"2026-01-02",publishedAt:"2026-01-02",images:["/images/products/tee-black-model.jpg","/images/products/tee-black-hat.jpg"],variants:[
    {id:"v2a",name:"M",sku:"PO-TEE-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v2b",name:"L",sku:"PO-TEE-002-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p3",name:"Clean White Logo Tee",slug:"clean-white-logo-tee",description:"A clean white tee with a small front hit. Easy to style, easy to wear. Fresh but still has that thrifted soul.",categorySlug:"t-shirts",price:4900,compareAtPrice:null,sku:"PO-TEE-003",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Pure Original",color:"White",material:"Cotton",measurements:"Pit to pit 50cm / Length 68cm",era:"2020s",careNotes:"Wash cold.",status:"PUBLISHED",featured:false,tags:"white,clean,minimal",createdAt:"2026-01-03",updatedAt:"2026-01-03",publishedAt:"2026-01-03",images:["/images/products/tee-white.jpg","/images/products/tee-original.jpg"],variants:[
    {id:"v3a",name:"S",sku:"PO-TEE-003-S",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v3b",name:"M",sku:"PO-TEE-003-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v3c",name:"L",sku:"PO-TEE-003-L",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p4",name:"Classic Blue Denim Jeans",slug:"classic-blue-denim-jeans",description:"Solid blue denim with a straight, wearable fit. No loud branding — just good jeans that go with everything.",categorySlug:"jeans",price:9900,compareAtPrice:12900,sku:"PO-JEAN-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Denim Co.",color:"Blue",material:"Denim",measurements:"Waist 42cm / Inseam 78cm",era:"2000s",careNotes:"Wash cold, hang dry.",status:"PUBLISHED",featured:true,tags:"denim,blue,classic",createdAt:"2026-01-04",updatedAt:"2026-01-04",publishedAt:"2026-01-04",images:["/images/products/jeans-folded.jpg","/images/products/jeans-rack.jpg"],variants:[
    {id:"v4a",name:"32",sku:"PO-JEAN-001-32",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v4b",name:"34",sku:"PO-JEAN-001-34",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v4c",name:"36",sku:"PO-JEAN-001-36",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p5",name:"Dark Wash Straight Jeans",slug:"dark-wash-straight-jeans",description:"Dark wash denim with a clean straight leg. A proper everyday pair with the right amount of wear.",categorySlug:"jeans",price:10900,compareAtPrice:null,sku:"PO-JEAN-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Levi's",color:"Dark Blue",material:"Denim",measurements:"Waist 40cm / Inseam 80cm",era:"90s",careNotes:"Wash sparingly.",status:"PUBLISHED",featured:false,tags:"denim,dark,vintage",createdAt:"2026-01-05",updatedAt:"2026-01-05",publishedAt:"2026-01-05",images:["/images/products/jeans-rack.jpg","/images/products/jeans-folded.jpg"],variants:[
    {id:"v5a",name:"30",sku:"PO-JEAN-002-30",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v5b",name:"32",sku:"PO-JEAN-002-32",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p6",name:"Vintage Leather Jacket",slug:"vintage-leather-jacket",description:"Real vintage leather with natural wear and serious presence. The kind of jacket that does the talking for you.",categorySlug:"jackets",price:24900,compareAtPrice:null,sku:"PO-JKT-001",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"L",condition:"VINTAGE",brand:"Vintage",color:"Black",material:"Leather",measurements:"Pit to pit 58cm / Length 65cm / Shoulders 48cm",era:"90s",careNotes:"Professional leather clean only.",status:"PUBLISHED",featured:true,tags:"leather,vintage,statement",createdAt:"2026-01-06",updatedAt:"2026-01-06",publishedAt:"2026-01-06",images:["/images/products/leather-jacket.jpg","/images/products/leather-jacket-2.jpg"],variants:[]}),
  p({id:"p7",name:"Black Leather Moto Jacket",slug:"black-leather-moto-jacket",description:"A tough moto cut with heavy hardware energy and worn leather texture. One piece, one owner, one story.",categorySlug:"jackets",price:22900,compareAtPrice:26900,sku:"PO-JKT-002",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"M",condition:"GOOD",brand:"Vintage",color:"Black",material:"Leather",measurements:"Pit to pit 54cm / Length 62cm",era:"2000s",careNotes:"Leather conditioner recommended.",status:"PUBLISHED",featured:true,tags:"leather,moto,black",createdAt:"2026-01-07",updatedAt:"2026-01-07",publishedAt:"2026-01-07",images:["/images/products/leather-jacket-2.jpg","/images/products/leather-jacket.jpg"],variants:[]}),
  p({id:"p8",name:"Tan Utility Bomber",slug:"tan-utility-bomber",description:"Lightweight bomber in a warm tan tone. Clean lines, easy fit, works over anything.",categorySlug:"jackets",price:14900,compareAtPrice:null,sku:"PO-JKT-003",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Utility",color:"Tan",material:"Nylon blend",measurements:"Pit to pit 60cm / Length 66cm",era:"2010s",careNotes:"Machine wash cold.",status:"PUBLISHED",featured:false,tags:"bomber,tan,utility",createdAt:"2026-01-08",updatedAt:"2026-01-08",publishedAt:"2026-01-08",images:["/images/products/bomber-tan.jpg"],variants:[
    {id:"v8a",name:"M",sku:"PO-JKT-003-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v8b",name:"L",sku:"PO-JKT-003-L",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p9",name:"Grey Essential Hoodie",slug:"grey-essential-hoodie",description:"Heavy, comfy, and clean. A grey hoodie with the right boxy shape and broken-in feel.",categorySlug:"hoodies",price:8900,compareAtPrice:null,sku:"PO-HOOD-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Essentials",color:"Grey",material:"Cotton fleece",measurements:"Pit to pit 60cm / Length 68cm",era:"2020s",careNotes:"Wash cold.",status:"PUBLISHED",featured:false,tags:"hoodie,grey,essential",createdAt:"2026-01-09",updatedAt:"2026-01-09",publishedAt:"2026-01-09",images:["/images/products/hoodie-grey.jpg"],variants:[
    {id:"v9a",name:"S",sku:"PO-HOOD-001-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v9b",name:"M",sku:"PO-HOOD-001-M",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v9c",name:"L",sku:"PO-HOOD-001-L",priceOverride:null,stockQuantity:2,sortOrder:3,isActive:true},
  ]}),
  p({id:"p10",name:"Deep Red Track Jacket",slug:"deep-red-track-jacket",description:"Sporty vintage track jacket in deep red. Sharp color, relaxed fit, easy statement.",categorySlug:"hoodies",price:7900,compareAtPrice:null,sku:"PO-HOOD-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Sport",color:"Red",material:"Polyester",measurements:"Pit to pit 56cm / Length 64cm",era:"90s",careNotes:"Wash cold.",status:"PUBLISHED",featured:false,tags:"track,vintage,red",createdAt:"2026-01-10",updatedAt:"2026-01-10",publishedAt:"2026-01-10",images:["/images/products/tracksuit-yellow.jpg","/images/products/hoodie-grey.jpg"],variants:[
    {id:"v10a",name:"M",sku:"PO-HOOD-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v10b",name:"L",sku:"PO-HOOD-002-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p11",name:"Minimal Logo Cap",slug:"minimal-logo-cap",description:"A clean cap with subtle branding. The easy finishing touch for any fit.",categorySlug:"accessories",price:3900,compareAtPrice:null,sku:"PO-ACC-001",stockQuantity:4,lowStockThreshold:2,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Pure Original",color:"Grey",material:"Cotton twill",measurements:"Adjustable strap",era:"2020s",careNotes:"Spot clean.",status:"PUBLISHED",featured:false,tags:"cap,hat,minimal",createdAt:"2026-01-11",updatedAt:"2026-01-11",publishedAt:"2026-01-11",images:["/images/products/cap-grey.jpg","/images/products/accessories-flatlay.jpg"],variants:[]}),
  p({id:"p12",name:"Everyday Crossbody Bag",slug:"everyday-crossbody-bag",description:"Small, practical, and clean. A daily bag that carries the essentials without trying too hard.",categorySlug:"accessories",price:5900,compareAtPrice:null,sku:"PO-ACC-002",stockQuantity:2,lowStockThreshold:1,sizeMode:"NONE",singleSize:null,condition:"GOOD",brand:"Urban",color:"Black",material:"Nylon",measurements:"25cm x 16cm",era:"2010s",careNotes:"Wipe clean.",status:"PUBLISHED",featured:false,tags:"bag,crossbody,everyday",createdAt:"2026-01-12",updatedAt:"2026-01-12",publishedAt:"2026-01-12",images:["/images/products/bags-flatlay.jpg","/images/products/backpack.jpg"],variants:[]}),
  p({id:"p13",name:"Streetwear Sling Bag",slug:"streetwear-sling-bag",description:"A compact sling with enough room for the real essentials. Worn once, ready for more.",categorySlug:"accessories",price:4500,compareAtPrice:null,sku:"PO-ACC-003",stockQuantity:1,lowStockThreshold:1,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Street",color:"Black",material:"Nylon",measurements:"22cm x 14cm",era:"2020s",careNotes:"Wipe clean.",status:"PUBLISHED",featured:false,tags:"bag,sling,street",createdAt:"2026-01-13",updatedAt:"2026-01-13",publishedAt:"2026-01-13",images:["/images/products/backpack.jpg","/images/products/bags-flatlay.jpg"],variants:[]}),
  p({id:"p14",name:"Oversized Dress Shirt",slug:"oversized-dress-shirt",description:"Crisp white shirt with a relaxed oversized drape. Dress it up, or wear it loose and messy.",categorySlug:"shirts",price:6900,compareAtPrice:null,sku:"PO-SHIRT-001",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Classic",color:"White",material:"Cotton",measurements:"Pit to pit 58cm / Length 78cm",era:"2000s",careNotes:"Iron low.",status:"PUBLISHED",featured:false,tags:"shirt,white,oversized",createdAt:"2026-01-14",updatedAt:"2026-01-14",publishedAt:"2026-01-14",images:["/images/products/shirt-white-tie.jpg"],variants:[
    {id:"v14a",name:"M",sku:"PO-SHIRT-001-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v14b",name:"L",sku:"PO-SHIRT-001-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p15",name:"Brown Washed Cord Shirt",slug:"brown-washed-cord-shirt",description:"A textured cord shirt with warm brown tone and soft structure. Looks even better worn in.",categorySlug:"shirts",price:7900,compareAtPrice:null,sku:"PO-SHIRT-002",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Vintage",color:"Brown",material:"Corduroy",measurements:"Pit to pit 56cm / Length 74cm",era:"90s",careNotes:"Wash cold.",status:"PUBLISHED",featured:false,tags:"cord,brown,vintage",createdAt:"2026-01-15",updatedAt:"2026-01-15",publishedAt:"2026-01-15",images:["/images/products/polos-rack.jpg","/images/products/shirt-white-tie.jpg"],variants:[
    {id:"v15a",name:"L",sku:"PO-SHIRT-002-L",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
  ]}),
];

export const mockOrders = [
  { id:"o1", orderNumber:"PO-20261206-0001", status:"DELIVERED", paymentMethod:"COD", paymentStatus:"PAID", total:12900, createdAt:"2026-12-01T10:00:00Z", customerName:"Demo Customer", email:"demo@pureoriginal.store", phone:"+213000000", wilaya:"Alger", address:"Rue 1" },
  { id:"o2", orderNumber:"PO-20261206-0002", status:"PENDING", paymentMethod:"COD", paymentStatus:"UNPAID", total:6900, createdAt:"2026-12-05T10:00:00Z", customerName:"Walk-in Client", email:"walkin@example.com", phone:"+213111111", wilaya:"Oran", address:"Rue 2" },
];

export const mockMessages = [
  { id:"m1", name:"Yacine", email:"yacine@example.com", phone:"+213555000", message:"Hi, do you deliver to Oran? Are the items washed before shipping?", status:"NEW", createdAt:"2026-12-05T10:00:00Z" },
];
