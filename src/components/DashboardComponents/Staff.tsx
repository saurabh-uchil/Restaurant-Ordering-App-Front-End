
import { useState } from "react";
import { Users, UserCheck, UserX, Plus, Search } from "lucide-react";


import AddStaffModal from "./AddStaffModal";
import { styles } from "../../styles/staff";

const Staff = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>TEAM MANAGEMENT</p>
          <h1 className={styles.title}>Staff</h1>
          <p className={styles.description}>
            Manage your restaurant team and their dashboard access.
          </p>
        </div>

        <button
          type="button"
          className={styles.addButton}
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus size={18} />
          Add Staff
        </button>
      </div>

      {/* Staff Summary */}
      <div className={styles.statsGrid}>
        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Total Staff</span>
            <Users size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>12</h2>
          <p className={styles.statsDescription}>
            Registered team members
          </p>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Active</span>
            <UserCheck size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>10</h2>
          <p className={styles.statsDescription}>
            With active access
          </p>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Disabled</span>
            <UserX size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>2</h2>
          <p className={styles.statsDescription}>
            Access currently disabled
          </p>
        </div>
      </div>

      {/* Team Members */}
      <div className={styles.teamSection}>
        <div className={styles.teamHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Team Members</h2>
            <p className={styles.sectionDescription}>
              Manage your restaurant staff and their access.
            </p>
          </div>

          <span className={styles.staffCount}>12 Members</span>
        </div>

        {/* Search and Filter */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />

            <input
              type="text"
              placeholder="Search staff members..."
              className={styles.searchInput}
            />
          </div>

          <select
            className={styles.filterSelect}
            defaultValue="all"
            aria-label="Filter staff by status"
          >
            <option value="all">All Staff</option>
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>

        {/* Empty State */}
        <div className={styles.staffList}>
          <div className={styles.emptyState}>
            <Users size={32} className={styles.emptyIcon} />

            <h3 className={styles.emptyTitle}>
              No staff members yet
            </h3>

            <p className={styles.emptyDescription}>
              Add your first team member to get started.
            </p>
          </div>
        </div>
      </div>

      {/* Add Staff Modal */}
      <AddStaffModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={(name) => {
          console.log("New staff member:", name);
          setIsAddModalOpen(false);
        }}
      />
    </div>
  );
};

export default Staff;
