
import { useState } from "react";
import {
  Building2,
  Mail,
  User,
  KeyRound,
  Copy,
  RefreshCw,
  Save,
} from "lucide-react";

import { settingsStyles as styles } from "../../styles/settings";

const Settings = () => {
  const [restaurantName, setRestaurantName] = useState("");
  const [description, setDescription] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [accountEmail, setAccountEmail] = useState("");

  const [kitchenCode, setKitchenCode] = useState("");

  const handleGenerateCode = () => {
    // Temporary frontend implementation.
    // Replace with backend API integration.
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setKitchenCode(code);
  };

  const handleCopyCode = async () => {
    if (!kitchenCode) return;

    await navigator.clipboard.writeText(kitchenCode);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect to update restaurant API here.
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>
            Manage your restaurant and account preferences.
          </p>
        </div>

        <form onSubmit={handleSave} className={styles.form}>
          {/* Restaurant Details */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <Building2 className={styles.sectionIcon} size={21} />

              <div>
                <h2 className={styles.sectionTitle}>
                  Restaurant Details
                </h2>
                <p className={styles.sectionDescription}>
                  Update your restaurant information.
                </p>
              </div>
            </div>

            <div className={styles.fields}>
              <div>
                <label className={styles.label}>
                  Restaurant Name
                </label>

                <input
                  type="text"
                  className={styles.input}
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  placeholder="Enter restaurant name"
                />
              </div>

              <div>
                <label className={styles.label}>
                  Restaurant Description
                </label>

                <textarea
                  className={`${styles.input} ${styles.textarea}`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell customers about your restaurant"
                />
              </div>

              <div>
                <label className={styles.label}>
                  Contact Email
                </label>

                <div className={styles.inputWrapper}>
                  <Mail
                    size={17}
                    className={styles.inputIcon}
                  />

                  <input
                    type="email"
                    className={`${styles.input} ${styles.inputWithIcon}`}
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="restaurant@example.com"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Account Details */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <User className={styles.sectionIcon} size={21} />

              <div>
                <h2 className={styles.sectionTitle}>
                  Account Details
                </h2>
                <p className={styles.sectionDescription}>
                  Your registered account information.
                </p>
              </div>
            </div>

            <div>
              <label className={styles.label}>
                Account Email
              </label>

              <input
                type="email"
                className={styles.input}
                value={accountEmail}
                onChange={(e) => setAccountEmail(e.target.value)}
                placeholder="Enter your account email"
              />
            </div>
          </section>

          {/* Kitchen Access */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <KeyRound className={styles.sectionIcon} size={21} />

              <div>
                <h2 className={styles.sectionTitle}>
                  Kitchen Access
                </h2>
                <p className={styles.sectionDescription}>
                  Manage kitchen access credentials.
                </p>
              </div>
            </div>

            <p className={styles.kitchenDescription}>
              Generate a kitchen access code to configure kitchen staff access.
            </p>

            {kitchenCode && (
              <div className={styles.kitchenCode}>
                <div>
                  <p className={styles.kitchenCodeLabel}>
                    Generated Kitchen Code
                  </p>

                  <p className={styles.kitchenCodeValue}>
                    {kitchenCode}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className={styles.copyButton}
                >
                  <Copy size={14} />
                  Copy
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleGenerateCode}
              className={styles.generateButton}
            >
              <RefreshCw size={16} />

              {kitchenCode
                ? "Regenerate Access Code"
                : "Generate Kitchen Access Code"}
            </button>
          </section>

          {/* Save Changes */}
          <div className={styles.footer}>
            <button
              type="submit"
              className={styles.saveButton}
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
