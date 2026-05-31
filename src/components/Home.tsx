import Link from "../router/Link";

export default function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-6 bg-neutral-100 p-6">
      <header className="text-center">
        <h1 className="text-2xl font-semibold tracking-wide text-neutral-900">
          コンビニ事前注文
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          入り口を選んでちゃむ
        </p>
      </header>

      <div className="flex w-full max-w-md flex-col gap-3">
        <Link
          to="/customer"
          className="rounded-md bg-neutral-900 px-4 py-4 text-center text-sm font-medium text-white hover:bg-neutral-700"
        >
          客側ページへ
        </Link>
        <Link
          to="/staff"
          className="rounded-md border border-neutral-300 bg-white px-4 py-4 text-center text-sm font-medium text-neutral-800 hover:border-neutral-900 hover:bg-neutral-50"
        >
          店員側ページへ
        </Link>
      </div>
    </div>
  );
}
