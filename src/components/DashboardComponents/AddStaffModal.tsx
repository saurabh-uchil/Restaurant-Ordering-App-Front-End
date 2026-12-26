import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  LoaderCircle,
  UserPlus,
  X,
} from "lucide-react";

import { modalStyles as styles } from "../../styles/addStaffModal";
import { useAddStaffMember } from "../../api/apihooks/useRestaurant";

interface AddStaffModalProps {
  isOpen: boolean;
  restaurantId: string;
  onClose: () => void;
  accessToken: string; 
}

interface CreatedStaff {
  staffId: number;
  accessCode: string;
}

const AddStaffModal = ({
  isOpen,
  restaurantId,
  onClose,
  accessToken,
}: AddStaffModalProps) => {
  const [name, setName] = useState("");
  const [createdStaff, setCreatedStaff] =
    useState<CreatedStaff | null>(null);
  const [copied, setCopied] = useState(false);

  const addStaffMutation = useAddStaffMember();

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || !restaurantId) return;

    addStaffMutation.mutate(
      {
        restaurantId,
        name: trimmedName,
        accessToken: accessToken, // You need to provide the
      },
      {
        onSuccess: (data) => {
          setCreatedStaff({
            staffId: data.staff.staffId,
            accessCode: data.accessCode,
          });
        },
      },
    );
  };

  const handleCopy = async () => {
    if (!createdStaff) return;

    try {
      await navigator.clipboard.writeText(
        createdStaff.accessCode,
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    setName("");
    setCreatedStaff(null);
    setCopied(false);
    addStaffMutation.reset();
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
              {createdStaff ? (
                <Check size={21} />
              ) : (
                <UserPlus size={21} />
              )}
            </div>

            <div>
              <h2 id="add-staff-title" className={styles.title}>
                {createdStaff
                  ? "Staff Created!"
                  : "Add Staff Member"}
              </h2>

              <p className={styles.subtitle}>
                {createdStaff
                  ? "Share these details with the staff member."
                  : "Add a new member to your restaurant team."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={addStaffMutation.isPending}
            className={styles.closeButton}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {createdStaff ? (
          <div className={styles.successContent}>
            <div className={styles.generatedField}>
              <label className={styles.label}>Staff ID</label>
              <p className={styles.generatedValue}>
                {createdStaff.staffId}
              </p>
            </div>

            <div className={styles.generatedField}>
              <label className={styles.label}>Access PIN</label>

              <div className={styles.pinRow}>
                <p className={styles.pinValue}>
                  {createdStaff.accessCode}
                </p>

                <button
                  type="button"
                  onClick={handleCopy}
                  className={styles.copyButton}
                >
                  {copied ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}
                  {copied ? "Copied" : "Copy PIN"}
                </button>
              </div>
            </div>

            <p className={styles.successDescription}>
              Keep this PIN secure. It will only be displayed during
              this confirmation.
            </p>

            <div className={styles.actions}>
              <button
                type="button"
                onClick={handleClose}
                className={styles.submitButton}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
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
                maxLength={80}
                disabled={addStaffMutation.isPending}
              />
            </div>

            {addStaffMutation.isError && (
              <p className={styles.error}>
                Unable to create staff member. Please try again.
              </p>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                onClick={handleClose}
                disabled={addStaffMutation.isPending}
                className={styles.cancelButton}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  addStaffMutation.isPending ||
                  !name.trim() ||
                  !restaurantId
                }
                className={styles.submitButton}
              >
                {addStaffMutation.isPending ? (
                  <>
                    <LoaderCircle
                      size={16}
                      className={styles.loader}
                    />
                    Creating...
                  </>
                ) : (
                  "Create Staff"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddStaffModal;
