
import { useState } from "react";
import {
  ShoppingBag,
  Wallet,
  ChartNoAxesColumnIncreasing,
  Clock,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { orderInsightsStyles as styles } from "../../styles/orderInsights";

const Orders = () => {
  const [dateRange, setDateRange] = useState("7");

  // Temporary sample data. We will replace this with API data.
  const overview = [
    {
      label: "Total Orders",
      value: "128",
      change: "+12%",
      description: "vs previous 7 days",
      icon: ShoppingBag,
    },
    {
      label: "Total Revenue",
      value: "$4,820",
      change: "+18%",
      description: "vs previous 7 days",
      icon: Wallet,
    },
    {
      label: "Average Order Value",
      value: "$37.65",
      change: "+5%",
      description: "vs previous 7 days",
      icon: ChartNoAxesColumnIncreasing,
    },
    {
      label: "Active Orders",
      value: "08",
      change: "",
      description: "Currently in progress",
      icon: Clock,
    },
  ];

  const weeklyOrders = [
    { day: "Mon", count: 18 },
    { day: "Tue", count: 24 },
    { day: "Wed", count: 20 },
    { day: "Thu", count: 31 },
    { day: "Fri", count: 42 },
    { day: "Sat", count: 55 },
    { day: "Sun", count: 38 },
  ];

  const maxOrders = Math.max(...weeklyOrders.map((item) => item.count));

  const orderStatuses = [
    { label: "Completed", count: 75, color: "#50B878" },
    { label: "Preparing", count: 15, color: "#F28A45" },
    { label: "Pending", count: 8, color: "#F6C45D" },
    { label: "Cancelled", count: 2, color: "#B9A6DF" },
  ];

  const recentOrders = [
    {
      orderNumber: 1022,
      table: 8,
      item: "Mushroom Risotto",
      quantity: 1,
      total: 36.8,
      status: "Completed",
      orderedAt: "1 Jan 2027, 9:00 PM",
    },
    {
      orderNumber: 1021,
      table: 2,
      item: "Ricotta Gnocchi",
      quantity: 2,
      total: 78.2,
      status: "Completed",
      orderedAt: "1 Jan 2027, 8:42 PM",
    },
    {
      orderNumber: 1020,
      table: 5,
      item: "Scotch Fillet (300g)",
      quantity: 1,
      total: 80.5,
      status: "Completed",
      orderedAt: "1 Jan 2027, 8:15 PM",
    },
  ];

  const statusClass = (status: string) => {
    switch (status) {
      case "Completed":
        return styles.completedBadge;
      case "Preparing":
        return styles.preparingBadge;
      case "Pending":
        return styles.pendingBadge;
      default:
        return styles.cancelledBadge;
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>ORDER INSIGHTS</p>
            <h1 className={styles.heading}>Order Insights</h1>
            <p className={styles.subtitle}>
              A quick overview of your restaurant's orders and performance.
            </p>
          </div>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className={styles.dateFilter}
            aria-label="Select date range"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>
        </div>

        {/* Overview Cards */}
        <div className={styles.overviewGrid}>
          {overview.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className={styles.statCard}>
                <div className={styles.statHeader}>
                  <p className={styles.statLabel}>{item.label}</p>
                  <Icon size={25} className={styles.statIcon} />
                </div>

                <p className={styles.statValue}>{item.value}</p>

                <p className={styles.statFooter}>
                  {item.change && (
                    <span className={styles.statPositive}>
                      <ArrowUpRight size={14} className="inline" />
                      {item.change}{" "}
                    </span>
                  )}
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className={styles.chartsGrid}>
          {/* Orders Over Time */}
          <section className={styles.chartCard}>
            <h2 className={styles.cardTitle}>Orders Over Time</h2>
            <p className={styles.cardDescription}>
              Number of orders received per day.
            </p>

            <div className={styles.barChart}>
              {weeklyOrders.map((item) => (
                <div key={item.day} className={styles.barColumn}>
                  <div
                    className={styles.bar}
                    style={{
                      height: `${(item.count / maxOrders) * 100}%`,
                    }}
                    title={`${item.count} orders`}
                  />

                  <span className={styles.barLabel}>{item.day}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Order Distribution */}
          <section className={styles.chartCard}>
            <h2 className={styles.cardTitle}>Orders by Status</h2>
            <p className={styles.cardDescription}>
              Breakdown of your restaurant's orders.
            </p>

            <div className={styles.statusContent}>
              <div
                className={styles.donut}
                style={{
                  background: `conic-gradient(
                    ${orderStatuses.map((item, index) => {
                      const start = orderStatuses
                        .slice(0, index)
                        .reduce((sum, current) => sum + current.count, 0);

                      const end = start + item.count;

                      return `${item.color} ${(start / 100) * 100}% ${(end / 100) * 100}%`;
                    }).join(", ")}
                  )`,
                }}
              >
                <div className={styles.donutInner}>
                  <span className={styles.donutValue}>128</span>
                  <span className={styles.donutLabel}>Orders</span>
                </div>
              </div>

              <div className={styles.legend}>
                {orderStatuses.map((item) => (
                  <div key={item.label} className={styles.legendRow}>
                    <div className={styles.legendLabel}>
                      <span
                        className={styles.legendDot}
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </div>

                    <span>
                      {item.count} ({Math.round((item.count / 128) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Recent Orders */}
        <section className={styles.recentSection}>
          <div className={styles.recentHeader}>
            <h2 className={styles.cardTitle}>Recent Orders</h2>

            <button type="button" className={styles.viewAll}>
              View All <ArrowRight size={15} className="ml-1 inline" />
            </button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.tableHeader}>
                  <th className={styles.headerCell}>Order #</th>
                  <th className={styles.headerCell}>Table</th>
                  <th className={styles.headerCell}>Items</th>
                  <th className={styles.headerCell}>Total</th>
                  <th className={styles.headerCell}>Status</th>
                  <th className={styles.headerCell}>Ordered At</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.orderNumber} className={styles.tableRow}>
                    <td className={styles.orderNumber}>
                      #{order.orderNumber}
                    </td>

                    <td className={styles.tableCell}>
                      Table {order.table}
                    </td>

                    <td className={styles.tableCell}>
                      {order.quantity} × {order.item}
                    </td>

                    <td className={styles.total}>
                      ${order.total.toFixed(2)}
                    </td>

                    <td className={styles.tableCell}>
                      <span
                        className={`${styles.statusBadge} ${statusClass(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className={styles.tableCell}>
                      {order.orderedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Orders;
