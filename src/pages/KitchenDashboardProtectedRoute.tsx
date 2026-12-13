import { Navigate, Outlet } from "react-router";

const KitchenDashboardProtectedRoute = () => {
  const accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    return <Navigate to={"/error"} replace />;
  }

  return <Outlet />;
};

export default KitchenDashboardProtectedRoute;
