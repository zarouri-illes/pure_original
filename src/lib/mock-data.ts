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
  { id:"c1", name:"Vestes", slug:"jackets", description:"Vestes d'hiver, coupe-vent et polaires pour affronter le froid.", imageUrl:"/images/products/leather-jacket.jpg", sortOrder:1, isActive:true, _count:{products:9} },
  { id:"c2", name:"Doudounes", slug:"puffer-jackets", description:"Doudounes chaudes et légères, prêtes pour les jours les plus froids.", imageUrl:"/images/products/bomber-tan.jpg", sortOrder:2, isActive:true, _count:{products:4} },
  { id:"c3", name:"Softshells", slug:"softshells", description:"Couches techniques respirantes et imperméables.", imageUrl:"/images/products/denim-jacket-model.jpg", sortOrder:3, isActive:true, _count:{products:1} },
  { id:"c4", name:"Pulls & mailles", slug:"knitwear", description:"Pulls chauds et mailles confortables à porter sous la veste.", imageUrl:"/images/products/hoodie-grey.jpg", sortOrder:4, isActive:true, _count:{products:1} },
  { id:"c5", name:"Accessoires", slug:"accessories", description:"Bonnets et accessoires essentiels pour l'hiver.", imageUrl:"/images/products/accessories-flatlay.jpg", sortOrder:5, isActive:true, _count:{products:1} },
];

export const mockCategories = cats;
export const mockCollections: Collection[] = [
  { id:"col1", name:"Nouveautés", slug:"new-arrivals", description:"Les dernières pièces d'hiver tout juste arrivées.", imageUrl:"/images/products/denim-jacket-model.jpg", sortOrder:1, isActive:true },
  { id:"col2", name:"Sélections du moment", slug:"curated-drops", description:"Le meilleur des vestes et doudounes, choisi à la main.", imageUrl:"/images/products/bomber-tan.jpg", sortOrder:2, isActive:true },
  { id:"col3", name:"Pièces uniques", slug:"one-of-one", description:"Des pièces d'hiver en stock limité. Pas de séries.", imageUrl:"/images/products/leather-jacket-2.jpg", sortOrder:3, isActive:true },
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
  p({id:"p1",name:"Polaire Denali North Face",slug:"north-face-denali-fleece",description:"La polaire iconique The North Face, chaude et douce, avec des renforts aux épaules. Une couche d'hiver fiable, facile à porter seule ou sous une veste.",categorySlug:"jackets",price:18900,compareAtPrice:22900,sku:"PO-JKT-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"The North Face",color:"Noir",material:"Polaire recyclée",measurements:"Aisselle à aisselle 56cm / Longueur 68cm",era:"Années 2010",careNotes:"Laver à froid, sécher sur fil.",status:"PUBLISHED",featured:true,tags:"polaire,fleece,hiver",createdAt:"2026-01-01",updatedAt:"2026-01-01",publishedAt:"2026-01-01",images:["/images/products/rack-neutral.jpg","/images/products/denim-jacket-model.jpg"],variants:[
    {id:"v1a",name:"S",sku:"PO-JKT-001-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v1b",name:"M",sku:"PO-JKT-001-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v1c",name:"L",sku:"PO-JKT-001-L",priceOverride:null,stockQuantity:1,sortOrder:3,isActive:true},
    {id:"v1d",name:"XL",sku:"PO-JKT-001-XL",priceOverride:null,stockQuantity:0,sortOrder:4,isActive:true},
  ]}),
  p({id:"p2",name:"Doudoune Nuptse 700 North Face",slug:"north-face-nuptse-700-puffer",description:"La Nuptse, référence des doudounes : duvet 700, col montant et coupe boxy reconnaissable entre toutes. Chaleur maximale pour les mois les plus froids.",categorySlug:"puffer-jackets",price:34900,compareAtPrice:null,sku:"PO-PUF-001",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"L",condition:"LIKE_NEW",brand:"The North Face",color:"Noir",material:"Nylon / duvet 700",measurements:"Aisselle à aisselle 60cm / Longueur 70cm",era:"Années 2020",careNotes:"Lavage délicat à froid.",status:"PUBLISHED",featured:true,tags:"doudoune,duvet,hiver",createdAt:"2026-01-02",updatedAt:"2026-01-02",publishedAt:"2026-01-02",images:["/images/products/bomber-tan.jpg","/images/products/rack-neutral.jpg"],variants:[]}),
  p({id:"p3",name:"Anorak Rainforest Napapijri",slug:"napapijri-rainforest-anorak",description:"L'anorak devenu classique : tissu déperlant, capuche ajustable et poche kangourou. L'esprit voyage et montagne, parfait pour l'hiver en ville comme dehors.",categorySlug:"jackets",price:27900,compareAtPrice:null,sku:"PO-JKT-002",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Napapijri",color:"Bleu marine",material:"Coton ripstop",measurements:"Aisselle à aisselle 58cm / Longueur 72cm",era:"Années 2010",careNotes:"Laver à 30°C.",status:"PUBLISHED",featured:true,tags:"anorak,impermeable,hiver",createdAt:"2026-01-03",updatedAt:"2026-01-03",publishedAt:"2026-01-03",images:["/images/products/denim-jacket-model.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v3a",name:"M",sku:"PO-JKT-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v3b",name:"L",sku:"PO-JKT-002-L",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p4",name:"Doudoune courte Napapijri",slug:"napapijri-short-puffer",description:"Doudoune courte et légère avec capuche, idéale pour les sorties d'hiver. Coupe propre, matière matte et finitions soignées.",categorySlug:"puffer-jackets",price:24900,compareAtPrice:27900,sku:"PO-PUF-002",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Napapijri",color:"Vert olive",material:"Nylon recyclé",measurements:"Aisselle à aisselle 57cm / Longueur 66cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"doudoune,legere,hiver",createdAt:"2026-01-04",updatedAt:"2026-01-04",publishedAt:"2026-01-04",images:["/images/products/bomber-tan.jpg"],variants:[
    {id:"v4a",name:"M",sku:"PO-PUF-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v4b",name:"L",sku:"PO-PUF-002-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p5",name:"Parka d'hiver Columbia",slug:"columbia-winter-parka",description:"Parka chaude Columbia avec capuche fourrée et isolation thermique. Conçue pour garder le vent et le froid dehors pendant les longues journées d'hiver.",categorySlug:"jackets",price:19900,compareAtPrice:null,sku:"PO-JKT-003",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Columbia",color:"Noir",material:"Polyester / isolation thermique",measurements:"Aisselle à aisselle 59cm / Longueur 78cm",era:"Années 2020",careNotes:"Lavage machine à froid.",status:"PUBLISHED",featured:true,tags:"parka,chaude,hiver",createdAt:"2026-01-05",updatedAt:"2026-01-05",publishedAt:"2026-01-05",images:["/images/products/leather-jacket.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v5a",name:"M",sku:"PO-JKT-003-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v5b",name:"L",sku:"PO-JKT-003-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v5c",name:"XL",sku:"PO-JKT-003-XL",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p6",name:"Polaire à col montant Columbia",slug:"columbia-fleece-jacket",description:"Polaire intermédiaire Columbia, chaude et respirante. Se porte sous une parka ou seule lors des journées fraîches.",categorySlug:"jackets",price:12900,compareAtPrice:null,sku:"PO-JKT-004",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Columbia",color:"Gris chiné",material:"Polaire polyester",measurements:"Aisselle à aisselle 55cm / Longueur 67cm",era:"Années 2010",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"polaire,col,chaud",createdAt:"2026-01-06",updatedAt:"2026-01-06",publishedAt:"2026-01-06",images:["/images/products/hoodie-grey.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v6a",name:"S",sku:"PO-JKT-004-S",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v6b",name:"M",sku:"PO-JKT-004-M",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v6c",name:"L",sku:"PO-JKT-004-L",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p7",name:"Softshell Jack Wolfskin",slug:"jack-wolfskin-softshell",description:"Softshell technique Jack Wolfskin : coupe-vent, déperlant et respirant, avec fermetures zippées et capuche ajustable. Parfait par temps sec et froid.",categorySlug:"softshells",price:16900,compareAtPrice:null,sku:"PO-SOFT-001",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"L",condition:"GOOD",brand:"Jack Wolfskin",color:"Anthracite",material:"Softshell polyester",measurements:"Aisselle à aisselle 58cm / Longueur 70cm",era:"Années 2010",careNotes:"Laver à froid, ne pas utiliser d'adoucissant.",status:"PUBLISHED",featured:false,tags:"softshell,technique,hiver",createdAt:"2026-01-07",updatedAt:"2026-01-07",publishedAt:"2026-01-07",images:["/images/products/denim-jacket-model.jpg","/images/products/rack-neutral.jpg"],variants:[]}),
  p({id:"p8",name:"Parka imperméable Jack Wolfskin",slug:"jack-wolfskin-waterproof-parka",description:"Parka robuste Jack Wolfskin, imperméable et isolée, pensée pour les hivers humides et le grand froid. Fermeture double et poches pratiques.",categorySlug:"jackets",price:22900,compareAtPrice:26900,sku:"PO-JKT-005",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Jack Wolfskin",color:"Violet foncé",material:"Nylon imperméable",measurements:"Aisselle à aisselle 60cm / Longueur 80cm",era:"Années 2000",careNotes:"Laver à 30°C, replanifier traitement déperlant.",status:"PUBLISHED",featured:false,tags:"parka,imperméable,hiver",createdAt:"2026-01-08",updatedAt:"2026-01-08",publishedAt:"2026-01-08",images:["/images/products/leather-jacket-2.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v8a",name:"L",sku:"PO-JKT-005-L",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v8b",name:"XL",sku:"PO-JKT-005-XL",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p9",name:"Veste de travail Detroit Carhartt",slug:"carhartt-detroit-jacket",description:"La veste Detroit de Carhartt, en toile épaisse et molletonnée, avec col en corduroy. Une pièce d'hiver solide qui se bonifie avec le temps.",categorySlug:"jackets",price:25900,compareAtPrice:null,sku:"PO-JKT-006",stockQuantity:1,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"L",condition:"GOOD",brand:"Carhartt",color:"Marron",material:"Canvas coton / molleton",measurements:"Aisselle à aisselle 59cm / Longueur 68cm",era:"Années 2010",careNotes:"Laver à froid, à l'envers.",status:"PUBLISHED",featured:true,tags:"workwear,veste,hiver",createdAt:"2026-01-09",updatedAt:"2026-01-09",publishedAt:"2026-01-09",images:["/images/products/leather-jacket.jpg","/images/products/bomber-tan.jpg"],variants:[]}),
  p({id:"p10",name:"Parka imperméable Timberland",slug:"timberland-waterproof-parka",description:"Parka Timberland imperméable avec capuche amovible et isolation légère. Une coupe droite et propre, prête pour la pluie et le froid.",categorySlug:"jackets",price:28900,compareAtPrice:null,sku:"PO-JKT-007",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Timberland",color:"Kaki",material:"Nylon imperméable",measurements:"Aisselle à aisselle 61cm / Longueur 79cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"parka,imperméable,timberland",createdAt:"2026-01-10",updatedAt:"2026-01-10",publishedAt:"2026-01-10",images:["/images/products/bomber-tan.jpg","/images/products/leather-jacket-2.jpg"],variants:[
    {id:"v10a",name:"L",sku:"PO-JKT-007-L",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v10b",name:"XL",sku:"PO-JKT-007-XL",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p11",name:"Coupe-vent Windrunner Nike",slug:"nike-windrunner-jacket",description:"Le Windrunner de Nike, chevron iconique et nylon léger coupe-vent. Une couche d'hiver facile à empiler sur un sweat.",categorySlug:"jackets",price:14900,compareAtPrice:17900,sku:"PO-JKT-008",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Nike",color:"Bleu",material:"Nylon",measurements:"Aisselle à aisselle 57cm / Longueur 69cm",era:"Années 2010",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"coupe-vent,nike,sport",createdAt:"2026-01-11",updatedAt:"2026-01-11",publishedAt:"2026-01-11",images:["/images/products/tracksuit-yellow.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v11a",name:"M",sku:"PO-JKT-008-M",priceOverride:null,stockQuantity:2,sortOrder:1,isActive:true},
    {id:"v11b",name:"L",sku:"PO-JKT-008-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p12",name:"Doudoune Adidas",slug:"adidas-puffer-jacket",description:"Doudoune Adidas chaude et légère avec bandes sur les manches et capuche. Un classique sport d'hiver, confortable et facile à porter.",categorySlug:"puffer-jackets",price:17900,compareAtPrice:null,sku:"PO-PUF-003",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Adidas",color:"Noir",material:"Recyclé / isolation synthétique",measurements:"Aisselle à aisselle 58cm / Longueur 68cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"doudoune,adidas,sport",createdAt:"2026-01-12",updatedAt:"2026-01-12",publishedAt:"2026-01-12",images:["/images/products/bomber-tan.jpg","/images/products/hoodie-grey.jpg"],variants:[
    {id:"v12a",name:"M",sku:"PO-PUF-003-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v12b",name:"L",sku:"PO-PUF-003-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p13",name:"Pull maille Lyle & Scott",slug:"lyle-scott-knit-jumper",description:"Pull en maille fine Lyle & Scott, col rond et petit logo brodé. La couche chaude et habillée à porter sous une veste d'hiver.",categorySlug:"knitwear",price:8900,compareAtPrice:null,sku:"PO-KNIT-001",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Lyle & Scott",color:"Bleu marine",material:"Laine mélangée",measurements:"Aisselle à aisselle 54cm / Longueur 66cm",era:"Années 2000",careNotes:"Lavage main ou programme laine.",status:"PUBLISHED",featured:false,tags:"pull,maille,hiver",createdAt:"2026-01-13",updatedAt:"2026-01-13",publishedAt:"2026-01-13",images:["/images/products/hoodie-grey.jpg","/images/products/polos-rack.jpg"],variants:[
    {id:"v13a",name:"M",sku:"PO-KNIT-001-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v13b",name:"L",sku:"PO-KNIT-001-L",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
  ]}),
  p({id:"p14",name:"Bonnet en maille Vans",slug:"vans-knit-beanie",description:"Bonnet en maille Vans, chaud et près de la tête, avec ourlet et étiquette tissée. L'accessoire d'hiver simple et efficace.",categorySlug:"accessories",price:2900,compareAtPrice:null,sku:"PO-ACC-001",stockQuantity:4,lowStockThreshold:2,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Vans",color:"Noir",material:"Acrylique",measurements:"Taille unique",era:"Années 2020",careNotes:"Laver à la main.",status:"PUBLISHED",featured:false,tags:"bonnet,hiver,accessoire",createdAt:"2026-01-14",updatedAt:"2026-01-14",publishedAt:"2026-01-14",images:["/images/products/cap-grey.jpg","/images/products/accessories-flatlay.jpg"],variants:[]}),
  p({id:"p15",name:"Veste de survêtement Puma",slug:"puma-track-jacket",description:"Veste de survêtement Puma vintage, fermeture zip et bande latérale contrastée. Une couche sport chaude pour l'hiver.",categorySlug:"jackets",price:11900,compareAtPrice:null,sku:"PO-JKT-009",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"VINTAGE",brand:"Puma",color:"Rouge",material:"Polyester",measurements:"Aisselle à aisselle 56cm / Longueur 65cm",era:"Années 90",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"survêtement,puma,vintage",createdAt:"2026-01-15",updatedAt:"2026-01-15",publishedAt:"2026-01-15",images:["/images/products/tracksuit-yellow.jpg","/images/products/hoodie-grey.jpg"],variants:[
    {id:"v15a",name:"M",sku:"PO-JKT-009-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v15b",name:"L",sku:"PO-JKT-009-L",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
  ]}),
  p({id:"p16",name:"Doudoune Kappa",slug:"kappa-puffer-jacket",description:"Doudoune Kappa au style sport italien, chaude et matelassée, avec les bandes emblématiques sur les épaules. Idéale pour les journées froides.",categorySlug:"puffer-jackets",price:15900,compareAtPrice:null,sku:"PO-PUF-004",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Kappa",color:"Bleu marine",material:"Nylon matelassé",measurements:"Aisselle à aisselle 58cm / Longueur 67cm",era:"Années 2000",careNotes:"Laver à froid.",status:"PUBLISHED",featured:true,tags:"doudoune,kappa,sport",createdAt:"2026-01-16",updatedAt:"2026-01-16",publishedAt:"2026-01-16",images:["/images/products/bomber-tan.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v16a",name:"M",sku:"PO-PUF-004-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v16b",name:"L",sku:"PO-PUF-004-L",priceOverride:null,stockQuantity:0,sortOrder:2,isActive:true},
  ]}),
  p({id:"p17",name:"Hoodie zippé The North Face",slug:"north-face-zip-hoodie",description:"Hoodie à fermeture zippée The North Face en molleton épais, chaud et confortable. Coupe droite, poche kangourou et capuche doublée : la couche parfaite pour les journées fraîches ou sous une doudoune.",categorySlug:"knitwear",price:14900,compareAtPrice:null,sku:"PO-KNIT-002",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"The North Face",color:"Gris chiné",material:"Molleton coton",measurements:"Aisselle à aisselle 56cm / Longueur 68cm",era:"Années 2010",careNotes:"Laver à froid, sécher à l'air libre.",status:"PUBLISHED",featured:true,tags:"hoodie,zip,molleton,hiver",createdAt:"2026-02-01",updatedAt:"2026-02-01",publishedAt:"2026-02-01",images:["/images/products/hoodie-grey.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v17a",name:"M",sku:"PO-KNIT-002-M",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v17b",name:"L",sku:"PO-KNIT-002-L",priceOverride:null,stockQuantity:2,sortOrder:2,isActive:true},
    {id:"v17c",name:"XL",sku:"PO-KNIT-002-XL",priceOverride:null,stockQuantity:1,sortOrder:3,isActive:true},
  ]}),
  p({id:"p18",name:"Doudoune légère Columbia",slug:"columbia-light-puffer",description:"Doudoune légère Columbia, facile à glisser dans un sac et pourtant bien chaude grâce à son isolation synthétique. Coupe près du corps, col montant et finitions propres pour un usage quotidien.",categorySlug:"puffer-jackets",price:21900,compareAtPrice:24900,sku:"PO-PUF-005",stockQuantity:3,lowStockThreshold:1,sizeMode:"SINGLE",singleSize:"M",condition:"LIKE_NEW",brand:"Columbia",color:"Bleu nuit",material:"Nylon / isolation synthétique",measurements:"Aisselle à aisselle 57cm / Longueur 67cm",era:"Années 2020",careNotes:"Laver à froid, ne pas utiliser d'adoucissant.",status:"PUBLISHED",featured:true,tags:"doudoune,legere,columbia,hiver",createdAt:"2026-02-02",updatedAt:"2026-02-02",publishedAt:"2026-02-02",images:["/images/products/bomber-tan.jpg","/images/products/hoodie-grey.jpg"],variants:[]}),
  p({id:"p19",name:"Softshell Napapijri",slug:"napapijri-softshell",description:"Softshell Napapijri déperlant et respirant, avec col haut, capuche ajustable et poches zippées. Pensé pour les sorties d'hiver où il faut rester au sec sans étouffer.",categorySlug:"softshells",price:18900,compareAtPrice:null,sku:"PO-SOFT-002",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Napapijri",color:"Noir",material:"Softshell déperlant",measurements:"Aisselle à aisselle 58cm / Longueur 70cm",era:"Années 2010",careNotes:"Laver à 30°C.",status:"PUBLISHED",featured:true,tags:"softshell,napapijri,technique,hiver",createdAt:"2026-02-03",updatedAt:"2026-02-03",publishedAt:"2026-02-03",images:["/images/products/denim-jacket-model.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v19a",name:"S",sku:"PO-SOFT-002-S",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v19b",name:"M",sku:"PO-SOFT-002-M",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v19c",name:"L",sku:"PO-SOFT-002-L",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p20",name:"Pull en laine Timberland",slug:"timberland-wool-jumper",description:"Pull en laine mélangée Timberland, col rond et maille épaisse qui tient bien la chaleur. Un basique d'hiver robuste, à porter seul ou sous une parka.",categorySlug:"knitwear",price:11900,compareAtPrice:null,sku:"PO-KNIT-003",stockQuantity:0,lowStockThreshold:2,sizeMode:"MULTIPLE",singleSize:null,condition:"GOOD",brand:"Timberland",color:"Camel",material:"Laine mélangée",measurements:"Aisselle à aisselle 55cm / Longueur 67cm",era:"Années 2000",careNotes:"Lavage à la main ou programme laine.",status:"PUBLISHED",featured:false,tags:"pull,laine,timberland,hiver",createdAt:"2026-02-04",updatedAt:"2026-02-04",publishedAt:"2026-02-04",images:["/images/products/hoodie-grey.jpg","/images/products/polos-rack.jpg"],variants:[
    {id:"v20a",name:"S",sku:"PO-KNIT-003-S",priceOverride:null,stockQuantity:1,sortOrder:1,isActive:true},
    {id:"v20b",name:"M",sku:"PO-KNIT-003-M",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v20c",name:"L",sku:"PO-KNIT-003-L",priceOverride:null,stockQuantity:0,sortOrder:3,isActive:true},
  ]}),
  p({id:"p21",name:"Coupe-vent Kappa",slug:"kappa-windbreaker",description:"Coupe-vent Kappa léger et compact, avec bandes contrastées sur les manches et fermeture zippée. Une couche sport facile à porter par-dessus un sweat ou une polaire.",categorySlug:"jackets",price:13900,compareAtPrice:null,sku:"PO-JKT-010",stockQuantity:0,lowStockThreshold:1,sizeMode:"MULTIPLE",singleSize:null,condition:"LIKE_NEW",brand:"Kappa",color:"Bleu roi",material:"Nylon",measurements:"Aisselle à aisselle 57cm / Longueur 69cm",era:"Années 2020",careNotes:"Laver à froid.",status:"PUBLISHED",featured:false,tags:"coupe-vent,kappa,sport,hiver",createdAt:"2026-02-05",updatedAt:"2026-02-05",publishedAt:"2026-02-05",images:["/images/products/tracksuit-yellow.jpg","/images/products/rack-neutral.jpg"],variants:[
    {id:"v21a",name:"S",sku:"PO-JKT-010-S",priceOverride:null,stockQuantity:0,sortOrder:1,isActive:true},
    {id:"v21b",name:"M",sku:"PO-JKT-010-M",priceOverride:null,stockQuantity:1,sortOrder:2,isActive:true},
    {id:"v21c",name:"L",sku:"PO-JKT-010-L",priceOverride:null,stockQuantity:1,sortOrder:3,isActive:true},
  ]}),
  p({id:"p22",name:"Bonnet en laine Carhartt",slug:"carhartt-wool-beanie",description:"Bonnet en maille épaisse Carhartt, chaud et ajusté, avec ourlet et petite étiquette tissée. L'accessoire d'hiver simple qui va avec toutes les vestes.",categorySlug:"accessories",price:3900,compareAtPrice:null,sku:"PO-ACC-002",stockQuantity:5,lowStockThreshold:2,sizeMode:"NONE",singleSize:null,condition:"LIKE_NEW",brand:"Carhartt",color:"Marron",material:"Laine acrylique",measurements:"Taille unique",era:"Années 2020",careNotes:"Laver à la main.",status:"PUBLISHED",featured:false,tags:"bonnet,carhartt,hiver,accessoire",createdAt:"2026-02-06",updatedAt:"2026-02-06",publishedAt:"2026-02-06",images:["/images/products/cap-grey.jpg","/images/products/accessories-flatlay.jpg"],variants:[]}),
];

export const mockOrders = [
  { id:"o1", orderNumber:"PO-20261206-0001", status:"DELIVERED", paymentMethod:"COD", paymentStatus:"PAID", subtotal:12900, shippingTotal:0, discountTotal:0, total:12900, createdAt:"2026-12-01T10:00:00Z", updatedAt:"2026-12-03T10:00:00Z", customerName:"Client Démo", email:"demo@pureoriginal.store", phone:"+213000000", wilaya:"Alger", address:"Rue 1, Alger Centre", customerNote:"Livrer après 16h.", discountCode:null },
  { id:"o2", orderNumber:"PO-20261206-0002", status:"PENDING", paymentMethod:"COD", paymentStatus:"UNPAID", subtotal:11800, shippingTotal:0, discountTotal:0, total:11800, createdAt:"2026-12-05T10:00:00Z", updatedAt:"2026-12-05T10:00:00Z", customerName:"Client Passage", email:"walkin@example.com", phone:"+213111111", wilaya:"Oran", address:"Rue 2, Oran", customerNote:null, discountCode:null },
];

export type MockOrderItem = {
  id: string;
  orderId: string;
  productId: string | null;
  variantId: string | null;
  productName: string;
  variantName: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export const mockOrderItems: MockOrderItem[] = [
  { id:"oi1", orderId:"o1", productId:"p6", variantId:"v6b", productName:"Polaire à col montant Columbia", variantName:"M", unitPrice:12900, quantity:1, lineTotal:12900 },
  { id:"oi2", orderId:"o2", productId:"p14", variantId:null, productName:"Bonnet en maille Vans", variantName:null, unitPrice:2900, quantity:1, lineTotal:2900 },
  { id:"oi3", orderId:"o2", productId:"p13", variantId:"v13a", productName:"Pull maille Lyle & Scott", variantName:"M", unitPrice:8900, quantity:1, lineTotal:8900 },
];

export const mockMessages = [
  { id:"m1", name:"Yacine", email:"yacine@example.com", phone:"+213555000", message:"Bonjour, est-ce que la livraison est disponible à Oran ?", status:"NEW", createdAt:"2026-12-05T10:00:00Z" },
];
