
import { useState } from "react";
import { useParams } from "react-router";

import KitchenHeader from "./KitchenHeader";
import { useRestuarant } from "../../api/apihooks/useRestaurant";
import { useGetActiveSessionsByRestaurantId, useCloseSession } from "../../api/apihooks/useOrder";

import { useSidebar } from "../../hooks/useSidebar";
import { kitchenLinks } from "../../data/kitchenDashboardLinks";
import SideNav from "../DashboardComponents/SideNav";
import { ContentState } from "../ContentState";

import ActiveSessionGrid, {
  type ActiveSession,
} from "./ActiveSesiionGrid";

import CloseSessionModal from "./CloseSessionModal";

import { styles } from "../../styles/Kitchen/ActiveSessions";

const ActiveSessions = () => {
  const { restaurant } = useParams<{ restaurant: string }>();
  const restaurantSlugName = restaurant ?? "";

  const [selectedSession, setSelectedSession] =
    useState<ActiveSession | null>(null);

  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const {
    data: restaurantData,
    isPending: isRestaurantPending,
    isError: isRestaurantError,
    error: restaurantError,
  } = useRestuarant(restaurantSlugName);

  const {
    data: sessions,
    isPending: isSessionsPending,
    isError: isSessionsError,
    error: sessionsError,
  } = useGetActiveSessionsByRestaurantId(restaurantData?._id ?? "");

  const closeSessionMutation = useCloseSession();

  const handleCloseSession = (session: ActiveSession) => {
    setSelectedSession(session);
  };

  const handleConfirmClose = () => {
    if (!selectedSession) return;

    closeSessionMutation.mutate(selectedSession._id, {
      onSuccess: () => {
        setSelectedSession(null);
      },
    });
  };

  const handleCancelClose = () => {
    if (closeSessionMutation.isPending) return;

    setSelectedSession(null);
    closeSessionMutation.reset();
  };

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
              onCloseSession={handleCloseSession}
            />
          )}
        </div>
      </div>

      {selectedSession && (
        <CloseSessionModal
          tableNumber={selectedSession.table}
          isOpen={true}
          isLoading={closeSessionMutation.isPending}
          error={closeSessionMutation.isError}
          onConfirm={handleConfirmClose}
          onCancel={handleCancelClose}
        />
      )}
    </div>
  );
};

export default ActiveSessions;
