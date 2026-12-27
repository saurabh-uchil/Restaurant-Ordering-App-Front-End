
import { ArrowRight, Eye, EyeOff, KeyRound, Lock, AlertCircle } from "lucide-react";
import { useState } from "react";

import kitchenIllustration from "../../assets/KitchenLogin.png";
import { kitchenLoginStyles as styles } from "../../styles/Kitchen/KitchenLogin";
import { illustrationStyles } from "../../styles/auth";
import { useNavigate, useParams } from "react-router-dom";

const KitchenLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [staffId, setStaffId] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");

  const { restaurant } = useParams<{ restaurant: string }>();
  const restaurantSlugName = restaurant ?? "";

  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!staffId.trim() || !accessCode.trim()) {
      setError("Please enter your Staff ID and access code.");
      return;
    }

    if (!/^\d+$/.test(staffId)) {
      setError("Staff ID must contain numbers only.");
      return;
    }

    if (!/^\d{4}$/.test(accessCode)) {
      setError("Access code must be exactly 4 digits.");
      return;
    }

    // Authentication will be connected to the backend next.
    navigate(`/kitchen/${restaurantSlugName}/dashboard`);
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          <span>The Pass</span>
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.illustrationSection}>
          <img
            src={kitchenIllustration}
            alt=""
            className={styles.illustration}
            style={illustrationStyles}
          />
        </div>

        <div className={styles.loginSection}>
          <p className={styles.kitchenLabel}>KITCHEN</p>

          <h1 className={styles.restaurantName}>Williams Bar</h1>

          <div className={styles.divider} />

          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.field}>
              <label htmlFor="staffId" className={styles.label}>
                Staff ID
              </label>

              <div className={styles.inputWrapper}>
                <KeyRound size={19} className={styles.inputIcon} />

                <input
                  id="staffId"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 1001"
                  className={styles.input}
                  value={staffId}
                  onChange={(e) => {
                    setStaffId(e.target.value.replace(/\D/g, ""));
                    setError("");
                  }}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="accessCode" className={styles.label}>
                Access Code
              </label>

              <div className={styles.inputWrapper}>
                <Lock size={19} className={styles.inputIcon} />

                <input
                  id="accessCode"
                  type={showPassword ? "text" : "password"}
                  inputMode="numeric"
                  placeholder="Enter your 4-digit code"
                  className={styles.input}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value.replace(/\D/g, "").slice(0, 4));
                    setError("");
                  }}
                  autoComplete="current-password"
                  maxLength={4}
                />

                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide access code" : "Show access code"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className={styles.errorMessage}>
                <AlertCircle size={17} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className={styles.loginButton}>
              <span>Log in</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Powered by</span>

        <div className={styles.footerLogo}>
          <span className={styles.logoDot} />
          <span>The Pass</span>
        </div>
      </footer>
    </main>
  );
};

export default KitchenLogin;
