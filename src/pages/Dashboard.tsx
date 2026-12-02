import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/DashboardComponents/Navbar";
import SideNav from "../components/DashboardComponents/SideNav";
import { useAuth, useCurrentUser } from "../store/authStore";
import { links } from "../data/dashboardLinks";
import { useSidebar } from "../hooks/useSidebar";


const Dashboard = () => {

  const {isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const currentUser = useCurrentUser(state => state.currentUser);

  const { setState } = useAuth;
  const { setState: setUserState } = useCurrentUser;

  // const accessToken = useAuth(state => state.accessToken);
  const navigate = useNavigate();

  const onLogout = () => {
    setState({ accessToken: "" });
    setUserState({ currentUser: {} });
    navigate("/");
  }
  //placeholder

  return (
    <div className="min-h-screen bg-[#FCFBF9]">
      <Navbar toggle={toggleSidebar} currentUser={currentUser} />

      <div className="flex">
        <SideNav
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          links={links}
          exactPath="/dashboard"
          onLogout={onLogout}
        />

        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;