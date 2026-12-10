// 商品的结构化数据（价格、库存、规格键、图片）。文字内容按语言放在 src/i18n/product-content.ts。
export type Stock = "in" | "low" | "out";

export type Sku = {
  nameKey: string;
  price: number;
  originalPrice?: number;
  stock: Stock;
};

export type Product = {
  id: string;
  code: string;
  /** 商品卡与详情弹窗的主图 */
  image: string;
  /** 详情弹窗图集（第一张即主图），均为 4:5 真实商品图 */
  gallery: string[];
  price: number;
  originalPrice: number;
  priceFrom: boolean;
  /** 手串精品款起步价（用于价格说明） */
  premiumFrom?: number;
  skus: Sku[];
};

const gallery = (id: string) => [1, 2, 3].map((n) => `/images/products/${id}/${n}.jpg`);

export const products: Product[] = [
  {
    id: "earrings",
    code: "MS-001",
    image: "/images/products/earrings/1.jpg",
    gallery: gallery("earrings"),
    price: 32.9,
    originalPrice: 36.9,
    priceFrom: false,
    skus: [{ nameKey: "earrings", price: 32.9, originalPrice: 36.9, stock: "in" }],
  },
  {
    id: "bracelet",
    code: "MS-002",
    image: "/images/products/bracelet/1.jpg",
    gallery: gallery("bracelet"),
    price: 35.1,
    originalPrice: 39,
    priceFrom: true,
    premiumFrom: 98,
    skus: [
      { nameKey: "premium6", price: 98, originalPrice: 109, stock: "in" },
      { nameKey: "premium7", price: 116, originalPrice: 129, stock: "in" },
      { nameKey: "premium8", price: 143, originalPrice: 159, stock: "in" },
      { nameKey: "premium9", price: 224, originalPrice: 249, stock: "low" },
      { nameKey: "premium10", price: 269, originalPrice: 299, stock: "in" },
      { nameKey: "premium11", price: 341, originalPrice: 379, stock: "low" },
      { nameKey: "premium12", price: 459, stock: "out" },
      { nameKey: "quality6", price: 35.1, originalPrice: 39, stock: "in" },
      { nameKey: "quality7", price: 44.1, originalPrice: 49, stock: "in" },
      { nameKey: "quality8", price: 62.1, originalPrice: 69, stock: "in" },
      { nameKey: "quality9", price: 80.1, originalPrice: 89, stock: "in" },
      { nameKey: "quality10", price: 109, stock: "out" },
    ],
  },
  {
    id: "cateye",
    code: "MS-003",
    image: "/images/products/cateye/1.jpg",
    gallery: gallery("cateye"),
    price: 133,
    originalPrice: 159,
    priceFrom: true,
    skus: [
      { nameKey: "giftBrand", price: 133, originalPrice: 159, stock: "in" },
      { nameKey: "giftHorse", price: 149, originalPrice: 179, stock: "in" },
      { nameKey: "giftRose", price: 149, originalPrice: 179, stock: "in" },
      { nameKey: "giftBear", price: 217, originalPrice: 259, stock: "in" },
      { nameKey: "giftFlower", price: 217, originalPrice: 259, stock: "in" },
    ],
  },
  {
    id: "pendant",
    code: "MS-004",
    image: "/images/products/pendant/1.jpg",
    gallery: gallery("pendant"),
    price: 359,
    originalPrice: 405,
    priceFrom: true,
    skus: [
      { nameKey: "blueChain", price: 389, originalPrice: 435, stock: "in" },
      { nameKey: "colorChain", price: 389, originalPrice: 435, stock: "in" },
      { nameKey: "blueOnly", price: 359, originalPrice: 405, stock: "in" },
      { nameKey: "colorOnly", price: 359, originalPrice: 405, stock: "in" },
    ],
  },
];

/** 首屏主视觉（真实佩戴图） */
export const heroImage = "/images/products/earrings/hero.jpg";
