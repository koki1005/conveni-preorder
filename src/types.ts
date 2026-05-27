export type Product = {
  id: string;
  name: string;
  category: "snack" | "tobacco" | "microwave" | "oden";
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderStage = "new" | "preparing" | "ready" | "done";

export type Order = {
  number: string;
  items: CartItem[];
  stage: OrderStage;
  createdAt: number;
};
