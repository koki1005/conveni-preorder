import { useOrders } from "../context/OrderContext";
import { PRODUCTS } from "../data/products";
import type { Order } from "../types";

const STAGE_LABEL: Record<string, string> = {
  new: "準備中",
  preparing: "準備中",
  ready: "受け渡し可能",
  done: "完了",
};

const STAGE_STEPS = ["準備中", "受け渡し可能", "完了"] as const;

function stageIndex(label: string) {
  return STAGE_STEPS.indexOf(label as (typeof STAGE_STEPS)[number]);
}

export default function CustomerView() {
  const {
    cart,
    addToCart,
    changeQuantity,
    removeFromCart,
    submitOrder,
    orders,
    myOrderNumber,
    resetMyOrder,
  } = useOrders();

  const myOrder: Order | undefined = myOrderNumber
    ? orders.find((o) => o.number === myOrderNumber)
    : undefined;

  const customerLabel = myOrder ? STAGE_LABEL[myOrder.stage] : null;
  const currentStep = customerLabel ? stageIndex(customerLabel) : -1;

  return (
    <section className="flex h-full flex-col gap-4 border-r border-neutral-200 bg-white p-6">
      <header>
        <h2 className="text-xl font-semibold tracking-wide text-neutral-900">
          客側画面
        </h2>
        <p className="text-sm text-neutral-500">
          商品を選んで「注文を送信」を押すと番号が発行されるちゃむ
        </p>
      </header>

      {myOrder && customerLabel ? (
        <div className="rounded-lg border border-neutral-300 bg-neutral-50 p-5">
          <p className="text-xs text-neutral-500">注文番号</p>
          <p className="text-5xl font-light tracking-widest text-neutral-900">
            {myOrder.number}
          </p>

          <div className="mt-4 flex items-center gap-2">
            {STAGE_STEPS.map((label, i) => {
              const done = i <= currentStep;
              return (
                <div key={label} className="flex flex-1 items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs ${
                      done
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-300 bg-white text-neutral-400"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span
                    className={`text-xs ${
                      done ? "text-neutral-900" : "text-neutral-400"
                    }`}
                  >
                    {label}
                  </span>
                  {i < STAGE_STEPS.length - 1 && (
                    <div
                      className={`h-px flex-1 ${
                        i < currentStep ? "bg-neutral-900" : "bg-neutral-300"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-sm text-neutral-700">
            {myOrder.items.map((c) => (
              <div key={c.product.id} className="flex justify-between py-0.5">
                <span>{c.product.name}</span>
                <span className="text-neutral-500">× {c.quantity}</span>
              </div>
            ))}
          </div>

          {myOrder.stage === "done" && (
            <button
              type="button"
              onClick={resetMyOrder}
              className="mt-4 w-full rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
            >
              新しい注文を始める
            </button>
          )}
        </div>
      ) : null}

      <div>
        <h3 className="mb-2 text-sm font-medium text-neutral-700">商品</h3>
        <div className="grid grid-cols-2 gap-2">
          {PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => addToCart(p)}
              className="rounded-md border border-neutral-300 bg-white px-3 py-3 text-sm text-neutral-800 hover:border-neutral-900 hover:bg-neutral-50"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <h3 className="mb-2 text-sm font-medium text-neutral-700">カート</h3>
        {cart.length === 0 ? (
          <p className="text-sm text-neutral-400">カートは空ちゃむ</p>
        ) : (
          <ul className="divide-y divide-neutral-200 rounded-md border border-neutral-200">
            {cart.map((c) => (
              <li
                key={c.product.id}
                className="flex items-center justify-between px-3 py-2 text-sm"
              >
                <span className="text-neutral-800">{c.product.name}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => changeQuantity(c.product.id, -1)}
                    className="h-6 w-6 rounded border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-neutral-800">
                    {c.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeQuantity(c.product.id, +1)}
                    className="h-6 w-6 rounded border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
                  >
                    ＋
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(c.product.id)}
                    className="ml-2 text-xs text-neutral-500 hover:text-neutral-900"
                  >
                    削除
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        onClick={submitOrder}
        disabled={cart.length === 0}
        className="rounded-md bg-neutral-900 px-4 py-3 text-sm font-medium text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
      >
        注文を送信
      </button>
    </section>
  );
}
