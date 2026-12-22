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
  { id:"c1", name:"T-shirts", slug:"t-shirts", description:"T-shirts graphiques, basiques et essentiels du quotidien.", imageUrl:"/images/products/tees-folded.jpg", sortOrder:1, isActive:true, _count:{products:5} },
  { id:"c2", name:"Jeans", slug:"jeans", description:"Du denim avec du caractère.", imageUrl:"/images/products/jeans-rack.jpg", sortOrder:2, isActive:true, _count:{products:2} },
  { id:"c3", name:"Vestes", slug:"jackets", description:"Des couches qui font toute la tenue.", imageUrl:"/images/products/leather-jacket.jpg", sortOrder:3, isActive:true, _count:{products:3} },
  { id:"c4", name:"Sweats à capuche", slug:"hoodies", description:"Des pièces confortables avec du style.", imageUrl:"/images/products/hoodie-grey.jpg", sortOrder:4, isActive:true, _count:{products:2} },
  { id:"c5", name:"Chemises", slug:"shirts", description:"Chemises boutonnées, imprimés et trouvailles propres.", imageUrl:"/images/products/shirt-white-tie.jpg", sortOrder:5, isActive:true, _count:{products:2} },
  { id:"c6", name:"Accessoires", slug:"accessories", description:"Le détail final.", imageUrl:"/images/products/accessories-flatlay.jpg", sortOrder:6, isActive:true, _count:{products:3} },
];

export const mockCategories = cats;
export const mockCollections: Collection[] = [
  { id:"col1", name:"Nouveautés", slug:"new-arrivals", description:"Des pièces fraîchement sélectionnées, tout juste arrivées.", imageUrl:"/images/products/rack-neutral.jpg", sortOrder:1, isActive:true },
  { id:"col2", name:"Sélections du moment", slug:"curated-drops", description:"Le meilleur du rack, choisi à la main.", imageUrl:"/images/products/bags-flatlay.jpg", sortOrder:2, isActive:true },
  { id:"col3", name:"Pièces uniques", slug:"one-of-one", description:"Des pièces uniques. Pas de séries.", imageUrl:"/images/products/leather-jacket-2.jpg", sortOrder:3, isActive:true },
];

function p(o: Omit<Product, "images"|"variants"|"category"|"categoryId"> & {images:string[]; variants?: Omit<Variant,"productId">[]; categorySlug?: string|null}): Product {
  const {images, variants=[], categorySlug, ...rest} = o;
  const category = cats.find(c=>c.slug===categorySlug) ?? null;
  return {
    ...rest,
    categoryId: category?.id ?? null,
    category,
    images: images.map((url,i)=>({id:`${rest.id}-img-${i}`, imageUrl:url, altText:rest.name, sortOrder:i, isPrimary:i===0})),
    variants: variants.map(v=>({...v, productId:rest.id})),
  };
}

export const mockProducts: Product[] = [
  p({id:"p1",name:"T-shirt graphique Pure Original",slug:"pure-original-graphic-tee",description:"Un t-shirt graphique sélectionné à la main avec une impression frontale audacieuse. Coton doux et usé, avec ce tombé vintage authentique. Le genre de pièce qui te va déjà comme si elle était à toi.",categorySlug:"t-shirts",price:6900,compareAtPrice:8900,sku:"PO-TEE-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Pure Original",color:"Blanc",material:"Coton",measurements:"Aisselle à aisselle 52cm / Longueur 70cm",era:"Années 2010",careNotes:"Laver à froid, à l'envers.",status:"PUBLISHED",featured:true,tags:"graphique,logo,essentiel",createdAt:"2026-01-01",updatedAt:"2026-01-01",publishedAt:"2026-01-01",images:["/images/products/tee-original.jpg","/images/products/tee-white.jpg","/images/products/tees-folded.jpg"],variants:[
    {id:"v1a",name:"S",sku:"PO-TEE-001-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v1b",name:"M",sku:"PO-TEE-001-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v1c",name:"L",sku:"PO-TEE-001-L",priceOverride:null,stockQuantity:1,sortOrder:3,isActive:true},
    {id:"v1d",name:"XL",sku:"PO-TEE-001-XL",priceOverride:null,stockQuantity:0,sortOrder:4,isActive:true},
  ]}),
  p({id:"p2",name:"T-shirt noir délavé à message",slug:"washed-black-statement-tee",description:"T-shirt noir délavé avec un lavage vécu et une coupe oversize décontractée. L'impression a cet aspect craquelé naturel qu'on ne peut pas imiter.",categorySlug:"t-shirts",price:5900,compareAtPrice:null,sku:"PO-TEE-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Vintage",color:"Noir",material:"Coton",measurements:"Aisselle à aisselle 55cm / Longueur 72cm",era:"Années 2000",careNotes:"Laver à froid.",status:"PUBLISHED",featured:true,tags:"noir,graphique,vintage",createdAt:"2026-01-02",updatedAt:"2026-01-02",publishedAt:"2026-01-02",images:["/images/products/tee-black-model.jpg","/images/products/tee-black-hat.jpg"],variants:[
    {id:"v2a",name:"M",sku:"PO-TEE-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v2b",name:"L",sku:"PO-TEE-002-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p3",name:"T-shirt blanc logo épuré",slug:"clean-white-logo-tee",description:"Un t-shirt blanc épuré avec un petit logo sur le devant. Facile à associer, facile à porter. Frais mais avec une âme de frip.",categorySlug:"t-shirts",price:4900,compareAtPrice:null,sku:"PO-TEE-003",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Pure Original",color:"Blanc",material:"Coton",measurements:"Aisselle à aisselle 50cm / Longueur 68cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"blanc,épuré,minimal",createdAt:"2026-01-03",updatedAt:"2026-01-03",publishedAt:"2026-01-03",images:["/images/products/tee-white.jpg","/images/products/tee-original.jpg"],variants:[
    {id:"v3a",name:"S",sku:"PO-TEE-003-S",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v3b",name:"M",sku:"PO-TEE-003-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v3c",name:"L",sku:"PO-TEE-003-L",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p4",name:"Jean en denim bleu classique",slug:"classic-blue-denim-jeans",description:"Un denim bleu solide avec une coupe droite facile à porter. Pas de logo criard — juste un bon jean qui va avec tout.",categorySlug:"jeans",price:9900,compareAtPrice:12900,sku:"PO-JEAN-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Denim Co.",color:"Bleu",material:"Denim",measurements:"Taille 42cm / Entrejambe 78cm",era:"Années 2000",careNotes:"Laver à froid, sécher sur fil.",status:"PUBLISHED",featured:true,tags:"denim,bleu,classique",createdAt:"2026-01-04",updatedAt:"2026-01-04",publishedAt:"2026-01-04",images:["/images/products/jeans-folded.jpg","/images/products/jeans-rack.jpg"],variants:[
    {id:"v4a",name:"32",sku:"PO-JEAN-001-32",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v4b",name:"34",sku:"PO-JEAN-001-34",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v4c",name:"36",sku:"PO-JEAN-001-36",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p5",name:"Jean droit délavé foncé",slug:"dark-wash-straight-jeans",description:"Denim délavé foncé avec une jambe droite nette. Une vraie paire du quotidien avec la dose d'usure qu'il faut.",categorySlug:"jeans",price:10900,compareAtPrice:null,sku:"PO-JEAN-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Levi's",color:"Bleu foncé",material:"Denim",measurements:"Taille 40cm / Entrejambe 80cm",era:"Années 90",careNotes:"Laver le moins possible.",status:"PUBLISHED",featured:false,tags:"denim,foncé,vintage",createdAt:"2026-01-05",updatedAt:"2026-01-05",publishedAt:"2026-01-05",images:["/images/products/jeans-rack.jpg","/images/products/jeans-folded.jpg"],variants:[
    {id:"v5a",name:"30",sku:"PO-JEAN-002-30",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v5b",name:"32",sku:"PO-JEAN-002-32",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p6",name:"Veste en cuir vintage",slug:"vintage-leather-jacket",description:"Du vrai cuir vintage avec une usure naturelle et une sacrée présence. Le genre de veste qui parle pour toi.",categorySlug:"jackets",price:24900,compareAtPrice:null,sku:"PO-JKT-001",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"L",condition:"VINTAGE",brand:"Vintage",color:"Noir",material:"Cuir",measurements:"Aisselle à aisselle 58cm / Longueur 65cm / Épaules 48cm",era:"Années 90",careNotes:"Nettoyage professionnel du cuir uniquement.",status:"PUBLISHED",featured:true,tags:"cuir,vintage,pièce forte",createdAt:"2026-01-06",updatedAt:"2026-01-06",publishedAt:"2026-01-06",images:["/images/products/leather-jacket.jpg","/images/products/leather-jacket-2.jpg"],variants:[]}),
  p({id:"p7",name:"Veste moto en cuir noir",slug:"black-leather-moto-jacket",description:"Une coupe moto robuste avec des finitions métalliques et une texture de cuir usé. Une pièce, un propriétaire, une histoire.",categorySlug:"jackets",price:22900,compareAtPrice:26900,sku:"PO-JKT-002",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"M",condition:"GOOD",brand:"Vintage",color:"Noir",material:"Cuir",measurements:"Aisselle à aisselle 54cm / Longueur 62cm",era:"Années 2000",careNotes:"Lait nourrissant pour cuir recommandé.",status:"PUBLISHED",featured:true,tags:"cuir,moto,noir",createdAt:"2026-01-07",updatedAt:"2026-01-07",publishedAt:"2026-01-07",images:["/images/products/leather-jacket-2.jpg","/images/products/leather-jacket.jpg"],variants:[]}),
  p({id:"p8",name:"Bomber utilitaire beige",slug:"tan-utility-bomber",description:"Bomber léger dans un beige chaud. Des lignes propres, une coupe facile, se porte par-dessus tout.",categorySlug:"jackets",price:14900,compareAtPrice:null,sku:"PO-JKT-003",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Utility",color:"Beige",material:"Mélange nylon",measurements:"Aisselle à aisselle 60cm / Longueur 66cm",era:"Années 2010",careNotes:"Lavage machine à froid.",status:"PUBLISHED",featured:false,tags:"bomber,beige,utilitaire",createdAt:"2026-01-08",updatedAt:"2026-01-08",publishedAt:"2026-01-08",images:["/images/products/bomber-tan.jpg"],variants:[
    {id:"v8a",name:"M",sku:"PO-JKT-003-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v8b",name:"L",sku:"PO-JKT-003-L",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p9",name:"Sweat à capuche gris essentiel",slug:"grey-essential-hoodie",description:"Épais, confortable et propre. Un hoodie gris avec la bonne coupe boxy et un toucher déjà cassé.",categorySlug:"hoodies",price:8900,compareAtPrice:null,sku:"PO-HOOD-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Essentials",color:"Gris",material:"Molleton de coton",measurements:"Aisselle à aisselle 60cm / Longueur 68cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"hoodie,gris,essentiel",createdAt:"2026-01-09",updatedAt:"2026-01-09",publishedAt:"2026-01-09",images:["/images/products/hoodie-grey.jpg"],variants:[
    {id:"v9a",name:"S",sku:"PO-HOOD-001-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v9b",name:"M",sku:"PO-HOOD-001-M",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v9c",name:"L",sku:"PO-HOOD-001-L",priceOverride:null,stockQuantity:2,sortOrder:3,isActive:true},
  ]}),
  p({id:"p10",name:"Veste de survêtement rouge profond",slug:"deep-red-track-jacket",description:"Veste de survêtement vintage sportive rouge profond. Une couleur franche, une coupe décontractée, une pièce forte facile à porter.",categorySlug:"hoodies",price:7900,compareAtPrice:null,sku:"PO-HOOD-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Sport",color:"Rouge",material:"Polyester",measurements:"Aisselle à aisselle 56cm / Longueur 64cm",era:"Années 90",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"survêtement,vintage,rouge",createdAt:"2026-01-10",updatedAt:"2026-01-10",publishedAt:"2026-01-10",images:["/images/products/tracksuit-yellow.jpg","/images/products/hoodie-grey.jpg"],variants:[
    {id:"v10a",name:"M",sku:"PO-HOOD-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v10b",name:"L",sku:"PO-HOOD-002-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p11",name:"Casquette minimaliste à logo",slug:"minimal-logo-cap",description:"Une casquette épurée avec une marque discrète. La touche finale facile pour n'importe quelle tenue.",categorySlug:"accessories",price:3900,compareAtPrice:null,sku:"PO-ACC-001",stockQuantity:4,lowStockThreshold:2,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Pure Original",color:"Gris",material:"Twill de coton",measurements:"Sangle réglable",era:"Années 2020",careNotes:"Nettoyage local.",status:"PUBLISHED",featured:false,tags:"casquette,chapeau,minimal",createdAt:"2026-01-11",updatedAt:"2026-01-11",publishedAt:"2026-01-11",images:["/images/products/cap-grey.jpg","/images/products/accessories-flatlay.jpg"],variants:[]}),
  p({id:"p12",name:"Sac banane du quotidien",slug:"everyday-crossbody-bag",description:"Petit, pratique et épuré. Un sac du quotidien qui transporte l'essentiel sans en faire trop.",categorySlug:"accessories",price:5900,compareAtPrice:null,sku:"PO-ACC-002",stockQuantity:2,lowStockThreshold:1,sizeMode:"NONE",singleSize:null,condition:"GOOD",brand:"Urban",color:"Noir",material:"Nylon",measurements:"25cm x 16cm",era:"Années 2010",careNotes:"Essuyer avec un chiffon.",status:"PUBLISHED",featured:false,tags:"sac,bandoulière,quotidien",createdAt:"2026-01-12",updatedAt:"2026-01-12",publishedAt:"2026-01-12",images:["/images/products/bags-flatlay.jpg","/images/products/backpack.jpg"],variants:[]}),
  p({id:"p13",name:"Sac sling streetwear",slug:"streetwear-sling-bag",description:"Un sling compact avec assez de place pour le vrai essentiel. Porté une fois, prêt pour la suite.",categorySlug:"accessories",price:4500,compareAtPrice:null,sku:"PO-ACC-003",stockQuantity:1,lowStockThreshold:1,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Street",color:"Noir",material:"Nylon",measurements:"22cm x 14cm",era:"Années 2020",careNotes:"Essuyer avec un chiffon.",status:"PUBLISHED",featured:false,tags:"sac,sling,street",createdAt:"2026-01-13",updatedAt:"2026-01-13",publishedAt:"2026-01-13",images:["/images/products/backpack.jpg","/images/products/bags-flatlay.jpg"],variants:[]}),
  p({id:"p14",name:"Chemise habillée oversize",slug:"oversized-dress-shirt",description:"Chemise blanche impeccable avec un tombé oversize décontracté. Porte-la habillée, ou loose et décontractée.",categorySlug:"shirts",price:6900,compareAtPrice:null,sku:"PO-SHIRT-001",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Classic",color:"Blanc",material:"Coton",measurements:"Aisselle à aisselle 58cm / Longueur 78cm",era:"Années 2000",careNotes:"Repasser à basse température.",status:"PUBLISHED",featured:false,tags:"chemise,blanc,oversize",createdAt:"2026-01-14",updatedAt:"2026-01-14",publishedAt:"2026-01-14",images:["/images/products/shirt-white-tie.jpg"],variants:[
    {id:"v14a",name:"M",sku:"PO-SHIRT-001-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v14b",name:"L",sku:"PO-SHIRT-001-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p15",name:"Chemise en velours côtelé brun délavé",slug:"brown-washed-cord-shirt",description:"Une chemise en velours côtelé texturée, dans un brun chaud et une structure douce. Elle est encore plus belle une fois portée.",categorySlug:"shirts",price:7900,compareAtPrice:null,sku:"PO-SHIRT-002",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Vintage",color:"Marron",material:"Velours côtelé",measurements:"Aisselle à aisselle 56cm / Longueur 74cm",era:"Années 90",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"velours,marron,vintage",createdAt:"2026-01-15",updatedAt:"2026-01-15",publishedAt:"2026-01-15",images:["/images/products/polos-rack.jpg","/images/products/shirt-white-tie.jpg"],variants:[
    {id:"v15a",name:"L",sku:"PO-SHIRT-002-L",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
  ]}),
];

export const mockOrders = [
  { id:"o1", orderNumber:"PO-20261206-0001", status:"DELIVERED", paymentMethod:"COD", paymentStatus:"PAID", total:12900, createdAt:"2026-12-01T10:00:00Z", customerName:"Client Démo", email:"demo@pureoriginal.store", phone:"+213000000", wilaya:"Alger", address:"Rue 1" },
  { id:"o2", orderNumber:"PO-20261206-0002", status:"PENDING", paymentMethod:"COD", paymentStatus:"UNPAID", total:6900, createdAt:"2026-12-05T10:00:00Z", customerName:"Client Passage", email:"walkin@example.com", phone:"+213111111", wilaya:"Oran", address:"Rue 2" },
];

export const mockMessages = [
  { id:"m1", name:"Yacine", email:"yacine@example.com", phone:"+213555000", message:"Bonjour, est-ce que la livraison est disponible à Oran ?", status:"NEW", createdAt:"2026-12-05T10:00:00Z" },
];
