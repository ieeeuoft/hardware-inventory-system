import InventoryDashboard from "./inventory-dashboard";
import { ProtectedRoute } from "./auth/ProtectedRoute";

export default function Home() {
  return (
    <ProtectedRoute>
      <InventoryDashboard />
    </ProtectedRoute>
  );
}
