
import {
  Armchair,
  ReceiptText,
  Smartphone,
  LockKeyhole,
} from "lucide-react";

import { gridStyles as styles } from "../../styles/Kitchen/ActiveSessionsGrid";

export interface ActiveSession {
  _id: string;
  table: number;
  status: string;
  totalOrders: number;
  connectedDevices: number;
}

interface ActiveSessionGridProps {
  sessions: ActiveSession[];
  onCloseSession: (sessionId: string) => void;
}

const ActiveSessionGrid = ({
  sessions,
  onCloseSession,
}: ActiveSessionGridProps) => {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={styles.sessionCount}>
          {sessions.length} active tables
        </span>
      </div>

      {sessions.length === 0 ? (
        <div className={styles.emptyState}>
          <Armchair className={styles.emptyIcon} />

          <h3 className={styles.emptyTitle}>
            No active sessions
          </h3>

          <p className={styles.emptyDescription}>
            There are currently no open dining tables.
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {sessions.map((session) => (
            <div key={session._id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.tableIcon}>
                  <Armchair size={21} />
                </div>

                <span className={styles.status}>
                  <span className={styles.statusDot} />
                  {session.status}
                </span>
              </div>

              <h3 className={styles.tableNumber}>
                Table {session.table}
              </h3>

              <div className={styles.metrics}>
                <div className={styles.metric}>
                  <div className={styles.metricHeader}>
                    <ReceiptText
                      size={15}
                      className={styles.metricIcon}
                    />
                    <span className={styles.metricLabel}>
                      Total Orders
                    </span>
                  </div>

                  <p className={styles.metricValue}>
                    {session.totalOrders}
                  </p>
                </div>

                <div className={styles.metric}>
                  <div className={styles.metricHeader}>
                    <Smartphone
                      size={15}
                      className={styles.metricIcon}
                    />
                    <span className={styles.metricLabel}>
                      Devices
                    </span>
                  </div>

                  <p className={styles.metricValue}>
                    {session.connectedDevices}
                  </p>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <button
                  type="button"
                  onClick={() => onCloseSession(session._id)}
                  className={styles.closeButton}
                >
                  <LockKeyhole size={15} />
                  Close Table
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ActiveSessionGrid;
