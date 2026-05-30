import bread from "@/assets/p-bread.jpg";
import cookies from "@/assets/p-cookies.jpg";
import granola from "@/assets/p-granola.jpg";
import pasta from "@/assets/p-pasta.jpg";
import flour from "@/assets/p-flour.jpg";
import chocolate from "@/assets/p-chocolate.jpg";

export type Category = "Boulangerie" | "Biscuits" | "Petit-déjeuner" | "Pâtes" | "Farines" | "Chocolat";

export const CATEGORIES: Category[] = [
  "Boulangerie",
  "Biscuits",
  "Petit-déjeuner",
  "Pâtes",
  "Farines",
  "Chocolat",
];

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  image: string;
  shortDescription: string;
  description: string;
  weight: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "boule-campagne",
    name: "Boule de campagne",
    category: "Boulangerie",
    price: 7.5,
    stock: 24,
    image: bread,
    weight: "500 g",
    shortDescription: "Mie aérée, croûte dorée. Levain artisanal sans gluten.",
    description:
      "Notre boule signature, pétrie à la main à partir d'un mélange de farines de riz, sarrasin et teff. Cuisson lente sur pierre pour une mie souple et une croûte croustillante.",
  },
  {
    id: "cookies-chocolat",
    name: "Cookies pépites de chocolat",
    category: "Biscuits",
    price: 9.9,
    stock: 60,
    image: cookies,
    weight: "Sachet de 6",
    shortDescription: "Fondants, généreux, 100% sans gluten.",
    description:
      "Pépites de chocolat noir 70%, beurre de baratte et farine d'avoine certifiée sans gluten. Cuits du jour.",
  },
  {
    id: "granola-miel",
    name: "Granola miel & amandes",
    category: "Petit-déjeuner",
    price: 12.0,
    stock: 40,
    image: granola,
    weight: "400 g",
    shortDescription: "Croustillant, doré au miel de fleurs.",
    description:
      "Flocons de sarrasin et de quinoa, amandes entières, graines de tournesol, légèrement caramélisés au miel. À déguster avec un yaourt nature.",
  },
  {
    id: "penne-riz",
    name: "Penne de riz complet",
    category: "Pâtes",
    price: 4.5,
    stock: 120,
    image: pasta,
    weight: "500 g",
    shortDescription: "Tenue parfaite à la cuisson.",
    description:
      "Pâtes italiennes 100% riz complet, extrudées au bronze. Une texture al dente authentique et un index glycémique maîtrisé.",
  },
  {
    id: "farine-amande",
    name: "Farine d'amande extra-fine",
    category: "Farines",
    price: 11.5,
    stock: 35,
    image: flour,
    weight: "750 g",
    shortDescription: "Poudre soyeuse pour pâtisseries fines.",
    description:
      "Amandes émondées et broyées au moulin de pierre. Idéale pour macarons, financiers et gâteaux moelleux.",
  },
  {
    id: "chocolat-noir",
    name: "Tablette chocolat noir 75%",
    category: "Chocolat",
    price: 6.8,
    stock: 80,
    image: chocolate,
    weight: "100 g",
    shortDescription: "Origine Équateur, notes boisées.",
    description:
      "Fèves de cacao Arriba Nacional torréfiées lentement. Sans lécithine, sans gluten, conchée 48 heures pour une texture veloutée.",
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
