
import { X, UserPlus } from "lucide-react";


import { useState } from "react";
import { modalStyles as styles } from "../../styles/addStaffModal";

interface AddStaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

const AddStaffModal = ({
  isOpen,
  onClose,
  onSubmit,
}: AddStaffModalProps) => {
  const [name, setName] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    onSubmit(trimmedName);
    setName("");
  };

  const handleClose = () => {
    setName("");
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-staff-title"
      >
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <div className={styles.icon}>
              <UserPlus size={21} />
            </div>

            <div>
              <h2 id="add-staff-title" className={styles.title}>
                Add Staff Member
              </h2>
              <p className={styles.subtitle}>
                Add a new member to your restaurant team.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className={styles.closeButton}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="staffName" className={styles.label}>
              Staff Name
            </label>

            <input
              id="staffName"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter staff member's name"
              className={styles.input}
              autoFocus
              required
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={handleClose}
              className={styles.cancelButton}
            >
              Cancel
            </button>

            <button type="submit" className={styles.submitButton}>
              Create Staff
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStaffModal;
