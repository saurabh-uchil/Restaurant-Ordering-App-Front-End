
import { useQuery } from "@tanstack/react-query";
import {
  Utensils,
  ClipboardList,
  RefreshCw,
} from "lucide-react";
import { api } from "../../api/api";
import { useAuth, useCurrentUser } from "../../store/authStore";
import { useGetRestaurantStats } from "../../api/apihooks/useRestaurant";
import RestaurantInfo from "./RestaurantInfo";
import StatsHeader from "./StatsHeader";
import StatsCard from "./statsCard";
import QuickActions from "./QuickAcitons";
import Popular from "./Popular";

import {
  quickActionsStyles,
  statsCardStyles,
} from "../../styles/stats";

import { popularItems } from "../../data/popularItemsMock";
import ContentState from "../ContentState";

const Stats = () => {
  const currentUser = useCurrentUser((state) => state.currentUser);
  const accessToken = useAuth((state) => state.accessToken);

  const restaurantId = currentUser?.restaurant;

  // Fetch restaurant details
  const {
    data,
    isPending: isRestaurantLoading,
    isError: isRestaurantError,
    error: restaurantError,
  } = useQuery({
    queryKey: ["restaurant", restaurantId],

    queryFn: async () => {
      const response = await api.get(`/restaurant/${restaurantId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return response.data;
    },

    enabled: Boolean(restaurantId && accessToken),
  });

  // Fetch restaurant statistics
  const {
    data: statsData,
    isPending: isStatsLoading,
    isError: hasStatsError,
    error: statsError,
  } = useGetRestaurantStats(restaurantId);

  if (!currentUser) {
    return (
      <ContentState
        type="error"
        title="User unavailable"
        description="Unable to retrieve your account information."
      />
    );
  }

  // Loading state
  if (isRestaurantLoading || isStatsLoading) {
    return (
      <ContentState
        type="loading"
        title="Loading dashboard..."
        description="Fetching your restaurant information and statistics."
      />
    );
  }

  // Error state
  if (isRestaurantError || hasStatsError) {
    return (
      <ContentState
        type="error"
        title="Unable to load dashboard"
        description={
          restaurantError?.message ||
          statsError?.message ||
          "Something went wrong while loading dashboard data."
        }
      />
    );
  }

  // Empty state
  if (!data || !statsData) {
    return (
      <ContentState
        type="empty"
        title="Dashboard data unavailable"
        description="We couldn't find the information for this restaurant."
      />
    );
  }

  // Build statistics cards using actual backend data
  const statsCards = [
    {
      name: "Menu Items",
      stats: statsData.totalMenuItems,
      icon: Utensils,
    },
    {
      name: "Active Orders",
      stats: statsData.activeOrders,
      icon: RefreshCw,
    },
    {
      name: "Orders Today",
      stats: statsData.totalOrdersToday,
      icon: ClipboardList,
    },
  ].map((stat) => <StatsCard key={stat.name} {...stat} />);

  return (
    <div>
      <StatsHeader username={currentUser.username ?? ""} />

      <RestaurantInfo
        isOpen
        address="1 William St, Melbourne, VIC 3000"
        restaurantName={data.name}
        description={data.description}
      />

      <div className={statsCardStyles.parentDiv}>
        {statsCards}
      </div>

      <div className={quickActionsStyles.parentDiv}>
        <Popular items={popularItems} />
        <QuickActions />
      </div>
    </div>
  );
};

export default Stats;
