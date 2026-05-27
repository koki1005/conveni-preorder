import "./App.css";
import CustomerView from "./components/CustomerView";
import StaffView from "./components/StaffView";
import { OrderProvider } from "./context/OrderContext";

export default function App() {
  return (
    <OrderProvider>
      <div className="grid h-screen grid-cols-[minmax(0,420px)_minmax(0,1fr)] bg-neutral-100">
        <CustomerView />
        <StaffView />
      </div>
    </OrderProvider>
  );
}
