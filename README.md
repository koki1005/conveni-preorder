# コンビニ事前注文プロトタイプ v1

コンビニ会計時の待ち時間を解消するための「事前注文 → 店員が先に準備 → レジで番号を伝えて受け取り＆会計だけ」フローを React で再現したデモ。

## 何ができる

- 左：客側画面 — 商品ボタンで注文を組み立て、送信すると3桁の注文番号が発行される
- 右：店員側画面 — 新規注文 / 準備中 / 受け渡し待ち の3カラム
- 客側と店員側は同じ state を共有しているため、操作がリアルタイムに連動する
- 注文カードには発行からの経過秒数が1秒ごとに更新表示される

データはローカル state のみで、リロードでリセットされる。

## 状態遷移

1. 客が「注文を送信」 → `new`（店員側「新規注文」、客側「準備中」）
2. 店員が「準備開始」 → `preparing`（店員側「準備中」、客側「準備中」）
3. 店員が「準備完了」 → `ready`（店員側「受け渡し待ち」、客側「受け渡し可能」、番号が大きく表示される）
4. 店員が「会計完了」 → `done`（店員側からは消える、客側は「完了」表示）

## 起動方法

```sh
npm install
npm run dev
```

デフォルトでは http://localhost:5173 で立ち上がる。デスクトップで開いて1画面で客側と店員側を同時に操作するデモ用。

## 主な構成

- `src/App.tsx` — 画面を左右2分割するレイアウト
- `src/context/OrderContext.tsx` — useContext による状態管理（カート / 注文一覧 / 経過時間 tick）
- `src/components/CustomerView.tsx` — 客側UI
- `src/components/StaffView.tsx` — 店員側UI
- `src/components/OrderCard.tsx` — 共通の注文カード
- `src/data/products.ts` — 商品定義（ハードコード）
- `src/types.ts` — 型定義

## 技術スタック

- React 19 + Vite + TypeScript
- Tailwind CSS v4（@tailwindcss/vite）
