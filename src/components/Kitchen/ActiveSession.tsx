
import { useParams } from "react-router";
import KitchenHeader from "./KitchenHeader";
import { useRestuarant } from "../../api/apihooks/useRestaurant";
import { useSidebar } from "../../hooks/useSidebar";
import { kitchenLinks } from "../../data/kitchenDashboardLinks";
import SideNav from "../DashboardComponents/SideNav";
import { ContentState } from "../ContentState";
import { styles } from "../../styles/Kitchen/ActiveSessions";
import ActiveSessionGrid from "./ActiveSesiionGrid";
import { useGetActiveSessionsByRestaurantId } from "../../api/apihooks/useOrder";

const ActiveSessions = () => {
  const { restaurant } = useParams<{ restaurant: string }>();
  const restaurantSlugName = restaurant ?? "";

  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const {
    data: restaurantData,
    isPending: isRestaurantPending,
    isError: isRestaurantError,
    error: restaurantError,
  } = useRestuarant(restaurantSlugName);

  // Fetch active sessions using the restaurant ID.
  const {
    data: sessions,
    isPending: isSessionsPending,
    isError: isSessionsError,
    error: sessionsError,
    refetch,
  } = useGetActiveSessionsByRestaurantId(restaurantData?._id ?? "");

  if (!restaurantSlugName) {
    return (
      <ContentState
        type="error"
        title="Invalid restaurant"
        description="The restaurant link is invalid."
      />
    );
  }

  if (isRestaurantPending) {
    return (
      <ContentState
        type="loading"
        title="Loading restaurant..."
        description="Getting your restaurant details."
      />
    );
  }

  if (isRestaurantError || !restaurantData) {
    return (
      <ContentState
        type="error"
        title="Unable to load restaurant"
        description={restaurantError?.message || "Restaurant not found."}
      />
    );
  }

  return (
    <div className={styles.page}>
      <KitchenHeader
        name={restaurantData.name}
        toggle={toggleSidebar}
      />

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

            <h1 className={styles.title}>Active Sessions</h1>

            <p className={styles.subtitle}>
              Monitor active dining sessions and manage table access.
            </p>
          </div>

          {isSessionsPending ? (
            <ContentState
              type="loading"
              title="Loading sessions..."
              description="Getting your active dining sessions."
            />
          ) : isSessionsError ? (
            <ContentState
              type="error"
              title="Unable to load sessions"
              description={
                sessionsError?.message ||
                "Something went wrong while loading sessions."
              }
            />
          ) : (
            <ActiveSessionGrid
              sessions={sessions ?? []}
              onCloseSession={(sessionId) => {
                console.log("Selected session:", sessionId);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ActiveSessions;
