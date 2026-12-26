
import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Plus,
  Search,
  AlertCircle,
  ShieldCheck,
  X,
  LoaderCircle,
} from "lucide-react";
import AddStaffModal from "./AddStaffModal";
import { useAuth, useCurrentUser } from "../../store/authStore";
import { styles } from "../../styles/staff";
import {
  useGetStaffMembers,
  useDisableStaffMember,
} from "../../api/apihooks/useStaff";

type StaffMember = {
  _id: string;
  staffId: number;
  name: string;
  isActive: boolean;
};

const Staff = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  const currentUser = useCurrentUser((state) => state.currentUser);
  const accessToken = useAuth((state) => state.accessToken);

  const restaurantId = currentUser?.restaurant ?? "";

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetStaffMembers(restaurantId, accessToken ?? "");

  const disableStaffMutation = useDisableStaffMember();

  const staffMembers: StaffMember[] = data ?? [];

  const filteredStaff = useMemo(() => {
    return staffMembers.filter((staff) => {
      const matchesSearch =
        staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        staff.staffId.toString().includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && staff.isActive) ||
        (statusFilter === "disabled" && !staff.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [staffMembers, searchTerm, statusFilter]);

  const totalStaff = staffMembers.length;
  const activeStaff = staffMembers.filter((staff) => staff.isActive).length;
  const disabledStaff = totalStaff - activeStaff;

  const handleDisableStaff = () => {
    if (!selectedStaff) return;

    disableStaffMutation.mutate(
      {
        restaurantId,
        staffId: selectedStaff.staffId,
        accessToken: accessToken ?? "",
      },
      {
        onSuccess: () => {
          setSelectedStaff(null);
        },
      }
    );
  };

  const closeConfirmation = () => {
    if (disableStaffMutation.isPending) return;

    setSelectedStaff(null);
    disableStaffMutation.reset();
  };

  return (
    <div className={styles.page}>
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
          disabled={!restaurantId}
        >
          <Plus size={18} />
          Add Staff
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Total Staff</span>
            <Users size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>{totalStaff}</h2>
          <p className={styles.statsDescription}>
            Registered team members
          </p>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Active</span>
            <UserCheck size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>{activeStaff}</h2>
          <p className={styles.statsDescription}>With active access</p>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsCardHeader}>
            <span className={styles.statsLabel}>Disabled</span>
            <UserX size={19} className={styles.statsIcon} />
          </div>
          <h2 className={styles.statsValue}>{disabledStaff}</h2>
          <p className={styles.statsDescription}>
            Access currently disabled
          </p>
        </div>
      </div>

      <div className={styles.teamSection}>
        <div className={styles.teamHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Team Members</h2>
            <p className={styles.sectionDescription}>
              Manage your restaurant staff and their access.
            </p>
          </div>

          <span className={styles.staffCount}>
            {totalStaff} Members
          </span>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search by name or staff ID..."
              className={styles.searchInput}
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter staff by status"
          >
            <option value="all">All Staff</option>
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>

        {isLoading ? (
          <div className={styles.loadingState}>
            <div className={styles.loader} />
            <p className={styles.loadingText}>
              Loading staff members...
            </p>
          </div>
        ) : isError ? (
          <div className={styles.errorState}>
            <div className={styles.errorIcon}>
              <AlertCircle size={22} />
            </div>

            <h3 className={styles.errorTitle}>
              Unable to load staff members
            </h3>

            <p className={styles.errorDescription}>
              Something went wrong while retrieving your team members.
              Please try again.
            </p>

            <button
              type="button"
              className={styles.retryButton}
              onClick={() => refetch()}
            >
              Try Again
            </button>
          </div>
        ) : filteredStaff.length === 0 ? (
          <div className={styles.emptyState}>
            <Users size={32} className={styles.emptyIcon} />

            <h3 className={styles.emptyTitle}>
              {staffMembers.length === 0
                ? "No staff members yet"
                : "No matching staff members"}
            </h3>

            <p className={styles.emptyDescription}>
              {staffMembers.length === 0
                ? "Add your first team member to get started."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          <div className={styles.staffList}>
            {filteredStaff.map((staff) => (
              <div key={staff._id} className={styles.staffRow}>
                <div>
                  <h3 className={styles.staffName}>{staff.name}</h3>
                  <p className={styles.staffId}>
                    Staff ID: {staff.staffId}
                  </p>
                </div>

                <div className={styles.staffActions}>
                  <span
                    className={`${styles.statusBadge} ${
                      staff.isActive
                        ? styles.activeBadge
                        : styles.disabledBadge
                    }`}
                  >
                    {staff.isActive ? "Active" : "Disabled"}
                  </span>

                  {staff.isActive && (
                    <button
                      type="button"
                      className={styles.accessButton}
                      onClick={() => {
                        disableStaffMutation.reset();
                        setSelectedStaff(staff);
                      }}
                    >
                      <ShieldCheck size={16} />
                      Disable Access
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Disable Staff Confirmation Dialog */}
      {selectedStaff && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmationModal}>
            <div className={styles.modalHeader}>
              <div className={styles.confirmationIcon}>
                <ShieldCheck size={22} />
              </div>

              <button
                type="button"
                className={styles.closeButton}
                onClick={closeConfirmation}
                disabled={disableStaffMutation.isPending}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className={styles.modalTitle}>
              Disable staff access?
            </h2>

            <p className={styles.modalDescription}>
              Are you sure you want to disable access for{" "}
              <strong>{selectedStaff.name}</strong>?
              Their dashboard access will be disabled.
            </p>

            <div className={styles.staffDetails}>
              <span>Staff ID</span>
              <strong>{selectedStaff.staffId}</strong>
            </div>

            {disableStaffMutation.isError && (
              <p className={styles.mutationError}>
                Unable to disable staff access. Please try again.
              </p>
            )}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={closeConfirmation}
                disabled={disableStaffMutation.isPending}
              >
                Cancel
              </button>

              <button
                type="button"
                className={styles.confirmButton}
                onClick={handleDisableStaff}
                disabled={disableStaffMutation.isPending}
              >
                {disableStaffMutation.isPending ? (
                  <>
                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                    />
                    Disabling...
                  </>
                ) : (
                  "Confirm Disable"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <AddStaffModal
        isOpen={isAddModalOpen}
        restaurantId={restaurantId}
        onClose={() => setIsAddModalOpen(false)}
        accessToken={accessToken ?? ""}
      />
    </div>
  );
};

export default Staff;
