
import { useParams } from "react-router";
import KitchenHeader from "./KitchenHeader";
import { useRestuarant } from "../../api/apihooks/useRestaurant";
import { useSidebar } from "../../hooks/useSidebar";
import { kitchenLinks } from "../../data/kitchenDashboardLinks";
import SideNav from "../DashboardComponents/SideNav";
import { ContentState } from "../ContentState";
import { styles } from "../../styles/Kitchen/ActiveSessions";

const ActiveSessions = () => {
  const { restaurant } = useParams<{ restaurant: string }>();
  const restaurantSlugName = restaurant ?? "";

  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const { data, isPending, isError, error } =
    useRestuarant(restaurantSlugName);

  if (!restaurantSlugName) {
    return (
      <ContentState
        type="error"
        title="Invalid restaurant"
        description="The restaurant link is invalid."
      />
    );
  }

  if (isPending) {
    return (
      <ContentState
        type="loading"
        title="Loading sessions..."
        description="Getting your active dining sessions."
      />
    );
  }

  if (isError || !data) {
    return (
      <ContentState
        type="error"
        title="Unable to load restaurant"
        description={error?.message || "Restaurant not found."}
      />
    );
  }

  return (
    <div className={styles.page}>
      <KitchenHeader name={data.name} toggle={toggleSidebar} />

      <div className={styles.container}>
        <SideNav
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          links={kitchenLinks(restaurantSlugName)}
          exactPath={`/restaurant/${restaurantSlugName}/active-sessions`}
        />

        <div className={styles.content}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>TABLE MANAGEMENT</p>

            <h1 className={styles.title}>
              Active Sessions
            </h1>

            <p className={styles.subtitle}>
              Monitor active dining sessions and manage table access.
            </p>
          </div>

          {/* Active session content will go here */}
        </div>
      </div>
    </div>
  );
};

export default ActiveSessions;
