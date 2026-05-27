import { useOrders } from "../context/OrderContext";
import OrderCard from "./OrderCard";

export default function StaffView() {
  const { orders, now, advance, removeOrder } = useOrders();

  const newOrders = orders.filter((o) => o.stage === "new");
  const preparing = orders.filter((o) => o.stage === "preparing");
  const ready = orders.filter((o) => o.stage === "ready");

  return (
    <section className="flex h-full flex-col bg-neutral-50 p-6">
      <header className="mb-4">
        <h2 className="text-xl font-semibold tracking-wide text-neutral-900">
          店員側画面
        </h2>
        <p className="text-sm text-neutral-500">
          各カラムのボタンで注文を次のステップに進めるちゃむ
        </p>
      </header>

      <div className="grid flex-1 grid-cols-3 gap-3 overflow-hidden">
        <Column title="新規注文" count={newOrders.length}>
          {newOrders.map((o) => (
            <OrderCard
              key={o.number}
              order={o}
              now={now}
              actionLabel="準備開始"
              onAction={() => advance(o.number, "preparing")}
            />
          ))}
        </Column>

        <Column title="準備中" count={preparing.length}>
          {preparing.map((o) => (
            <OrderCard
              key={o.number}
              order={o}
              now={now}
              actionLabel="準備完了"
              onAction={() => advance(o.number, "ready")}
            />
          ))}
        </Column>

        <Column title="受け渡し待ち" count={ready.length}>
          {ready.map((o) => (
            <OrderCard
              key={o.number}
              order={o}
              now={now}
              actionLabel="会計完了"
              onAction={() => removeOrder(o.number)}
              emphasizeNumber
            />
          ))}
        </Column>
      </div>
    </section>
  );
}

function Column({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col rounded-md border border-neutral-200 bg-white">
      <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2">
        <h3 className="text-sm font-medium text-neutral-800">{title}</h3>
        <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs text-neutral-700">
          {count}
        </span>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {count === 0 ? (
          <p className="text-xs text-neutral-400">なし</p>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
