import "./App.css";
import CustomerView from "./components/CustomerView";
import StaffView from "./components/StaffView";
import Home from "./components/Home";
import Link from "./router/Link";
import { useRoute } from "./router/useRoute";
import { OrderProvider } from "./context/OrderContext";

export default function App() {
  const { path } = useRoute();

  return (
    <OrderProvider>
      {path === "/customer" ? (
        <PageShell>
          <CustomerView />
        </PageShell>
      ) : path === "/staff" ? (
        <PageShell>
          <StaffView />
        </PageShell>
      ) : (
        <Home />
      )}
    </OrderProvider>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col bg-neutral-100">
      <nav className="flex items-center gap-3 border-b border-neutral-200 bg-white px-4 py-2 text-xs">
        <Link to="/" className="text-neutral-500 hover:text-neutral-900">
          ← トップ
        </Link>
        <span className="text-neutral-300">|</span>
        <Link to="/customer" className="text-neutral-700 hover:text-neutral-900">
          客側
        </Link>
        <Link to="/staff" className="text-neutral-700 hover:text-neutral-900">
          店員側
        </Link>
      </nav>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
