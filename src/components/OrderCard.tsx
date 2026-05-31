import type { Order } from "../types";

type Props = {
  order: Order;
  now: number;
  actionLabel?: string;
  onAction?: () => void;
  emphasizeNumber?: boolean;
};

function formatElapsed(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m}分${s}秒` : `${s}秒`;
}

export default function OrderCard({
  order,
  now,
  actionLabel,
  onAction,
  emphasizeNumber = false,
}: Props) {
  const elapsed = formatElapsed(now - order.createdAt);

  return (
    <div className="rounded-md border border-neutral-300 bg-white p-3 shadow-sm">
      <div className="flex items-baseline justify-between">
        <span
          className={
            emphasizeNumber
              ? "text-4xl font-light tracking-widest text-neutral-900"
              : "text-2xl font-light tracking-widest text-neutral-900"
          }
        >
          {order.number}
        </span>
        <span className="text-xs text-neutral-500">経過 {elapsed}</span>
      </div>

      <ul className="mt-2 space-y-0.5 text-sm text-neutral-700">
        {order.items.map((c) => (
          <li
            key={`${c.product.id}-${c.heating ? "h" : "n"}`}
            className="flex justify-between"
          >
            <span>
              {c.product.name}
              {c.product.requiresHeating && (
                <span
                  className={`ml-1 rounded px-1 py-0.5 text-[10px] ${
                    c.heating
                      ? "bg-orange-100 text-orange-700"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {c.heating ? "温め" : "そのまま"}
                </span>
              )}
            </span>
            <span className="text-neutral-500">× {c.quantity}</span>
          </li>
        ))}
      </ul>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-3 w-full rounded-md bg-neutral-900 px-3 py-2 text-xs font-medium text-white hover:bg-neutral-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
