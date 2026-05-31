import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { CartItem, Order, OrderStage, Product } from "../types";

type OrderContextValue = {
  cart: CartItem[];
  orders: Order[];
  now: number;
  myOrderNumber: string | null;
  addToCart: (product: Product, heating?: boolean) => void;
  changeQuantity: (productId: string, heating: boolean, delta: number) => void;
  removeFromCart: (productId: string, heating: boolean) => void;
  submitOrder: () => string | null;
  resetMyOrder: () => void;
  advance: (orderNumber: string, to: OrderStage) => void;
  removeOrder: (orderNumber: string) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

const pad3 = (n: number) => n.toString().padStart(3, "0");

const sameLine = (c: CartItem, productId: string, heating: boolean) =>
  c.product.id === productId && Boolean(c.heating) === heating;

export function OrderProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [myOrderNumber, setMyOrderNumber] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const counterRef = useRef(0);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const addToCart = useCallback((product: Product, heating?: boolean) => {
    const h = product.requiresHeating ? Boolean(heating) : false;
    setCart((prev) => {
      const found = prev.find((c) => sameLine(c, product.id, h));
      if (found) {
        return prev.map((c) =>
          sameLine(c, product.id, h) ? { ...c, quantity: c.quantity + 1 } : c,
        );
      }
      return [...prev, { product, quantity: 1, heating: h }];
    });
  }, []);

  const changeQuantity = useCallback(
    (productId: string, heating: boolean, delta: number) => {
      setCart((prev) =>
        prev
          .map((c) =>
            sameLine(c, productId, heating)
              ? { ...c, quantity: c.quantity + delta }
              : c,
          )
          .filter((c) => c.quantity > 0),
      );
    },
    [],
  );

  const removeFromCart = useCallback((productId: string, heating: boolean) => {
    setCart((prev) => prev.filter((c) => !sameLine(c, productId, heating)));
  }, []);

  const submitOrder = useCallback(() => {
    if (cart.length === 0) return null;
    counterRef.current += 1;
    const number = pad3(counterRef.current);
    const order: Order = {
      number,
      items: cart,
      stage: "new",
      createdAt: Date.now(),
    };
    setOrders((prev) => [...prev, order]);
    setCart([]);
    setMyOrderNumber(number);
    return number;
  }, [cart]);

  const resetMyOrder = useCallback(() => setMyOrderNumber(null), []);

  const advance = useCallback((orderNumber: string, to: OrderStage) => {
    setOrders((prev) =>
      prev.map((o) => (o.number === orderNumber ? { ...o, stage: to } : o)),
    );
  }, []);

  const removeOrder = useCallback((orderNumber: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.number === orderNumber ? { ...o, stage: "done" } : o,
      ),
    );
  }, []);

  const value = useMemo<OrderContextValue>(
    () => ({
      cart,
      orders,
      now,
      myOrderNumber,
      addToCart,
      changeQuantity,
      removeFromCart,
      submitOrder,
      resetMyOrder,
      advance,
      removeOrder,
    }),
    [
      cart,
      orders,
      now,
      myOrderNumber,
      addToCart,
      changeQuantity,
      removeFromCart,
      submitOrder,
      resetMyOrder,
      advance,
      removeOrder,
    ],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used inside OrderProvider");
  return ctx;
}
