
import { AlertTriangle, X, LoaderCircle } from "lucide-react";

import { modalStyles as styles } from "../../styles/Kitchen/CloseSessionModal";

interface CloseSessionModalProps {
  tableNumber: number;
  isOpen: boolean;
  isLoading: boolean;
  error: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const CloseSessionModal = ({
  tableNumber,
  isOpen,
  isLoading,
  error,
  onConfirm,
  onCancel,
}: CloseSessionModalProps) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="close-session-title"
      >
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <div className={styles.icon}>
              <AlertTriangle size={22} />
            </div>

            <h2 id="close-session-title" className={styles.title}>
              Close Table {tableNumber}?
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className={styles.dismissButton}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <p className={styles.description}>
          Are you sure you want to close this dining session? All customer
          devices connected to this session will lose access. Any existing
          orders will be preserved.
        </p>

        {error && (
          <p className={styles.error}>
            Unable to close this session. Please try again.
          </p>
        )}

        <div className={styles.divider} />

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className={styles.cancelButton}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={styles.confirmButton}
          >
            {isLoading ? (
              <>
                <LoaderCircle size={16} className={styles.loader} />
                Closing...
              </>
            ) : (
              "Close Table"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CloseSessionModal;
