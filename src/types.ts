export type Product = {
  id: string;
  name: string;
  category: "snack" | "tobacco" | "microwave" | "oden";
  requiresHeating?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
  heating?: boolean;
};

export type OrderStage = "new" | "preparing" | "ready" | "done";

export type Order = {
  number: string;
  items: CartItem[];
  stage: OrderStage;
  createdAt: number;
};
