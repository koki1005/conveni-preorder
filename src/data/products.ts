import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  { id: "famichiki",   name: "ファミチキ",          category: "snack" },
  { id: "hotdog",      name: "ホットドッグ",        category: "snack" },
  { id: "nikuman",     name: "肉まん",              category: "snack",     requiresHeating: true },
  { id: "mevius",      name: "タバコ (メビウス)",   category: "tobacco" },
  { id: "sevenstar",   name: "タバコ (セブンスター)", category: "tobacco" },
  { id: "bento_warm",  name: "弁当レンチン (温め)", category: "microwave", requiresHeating: true },
  { id: "oden",        name: "おでん",              category: "oden" },
];
