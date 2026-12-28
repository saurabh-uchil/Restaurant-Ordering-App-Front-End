import { Navigate, Outlet } from "react-router";
import { useKitchenAuth } from "../store/authStore";

const KitchenDashboardProtectedRoute = () => {
  const accessToken = useKitchenAuth((state) => state.kitchenAccessToken);

  if (!accessToken) {
    return <Navigate to={"/error"} replace />;
  }

  return <Outlet />;
};

export default KitchenDashboardProtectedRoute;
