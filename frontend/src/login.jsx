"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "./i18n";

import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from "./firebase";

import styles from "./login.module.css";
import { useNavigate } from "react-router-dom";
import logo from "../src/assets/madarij al-hikma logo_page-0001.jpg";

// Fonction pour créer le compte Sheikh - À CONSERVER TEMPORAIREMENT
const createSheikhAccount = async () => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      "madarijalhikmainstitut@gmail.com",
      "M@darij2025"
    );
    const user = userCredential.user;
    console.log("Compte Sheikh créé avec succès:", user.uid);

    const res = await fetch("http://localhost/sheikh-site/backend/sync-user.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uid: user.uid,
        email: user.email,
        firstname: "Sheikh",
        lastname: "ABderrahmane",
        phone_number: "0000000000",
        city: "Rabat",
        // Le backend doit attribuer automatiquement le rôle "sheikh" pour cet email/UID
      }),
    });

    const data = await res.json();
    console.log("Création Sheikh réussie:", data);
    alert("Compte Sheikh créé avec succès !");
  } catch (error) {
    console.error("Erreur lors de la création du compte Sheikh:", error);
    alert("Erreur: " + error.message);
  }
};

function Login({ user, userRole, setUser, setUserRole }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPendingMessage, setShowPendingMessage] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  /**
   * LOGIQUE DE REDIRECTION MISE À JOUR (BASÉE SUR LA PREMIÈRE VERSION)
   */
  const handleUserResponse = (data, firebaseUser) => {
    console.log("[handleUserResponse] data:", data);

    if (!data?.success) {
      console.error("[handleUserResponse] data.success false:", data);
      alert(t("serverError") + (data?.error || "Unknown error."));
      return;
    }

    const role = data.user?.role;
    const status = data.user?.status;

    // Mise à jour de l'état global et du localStorage
    localStorage.setItem("firebase_uid", firebaseUser.uid);
    localStorage.setItem("user_role", role);
    localStorage.setItem("user_status", status);
    if (typeof setUser === "function") setUser(firebaseUser);
    if (typeof setUserRole === "function") setUserRole(role);

    // 1. Statut en attente (Pending)
    if (status === "pending") {
      console.log("🕐 Utilisateur en attente d'approbation.");
      setShowPendingMessage(true);
      return; // Stop la redirection
    }

    // 2. Statut approuvé
    if (status === "approved") {
      console.log("✅ Utilisateur approuvé. Connexion réussie.");

      if (role === "sheikh" || role === "admin") {
        console.log("Redirect -> /dashboard-admin");
        navigate("/dashboard-admin", { replace: true });
      } else if (role === "user") {
        console.log("Redirect -> /user-dashboard");
        navigate("/user-dashboard", { replace: true });
      } else {
        // Cas où le statut est approuvé, mais le rôle est inconnu
        console.error("Rôle inconnu malgré le statut approuvé:", role);
        alert(t("unknownUserRole"));
      }
    } else {
      // Cas de statut non géré (ex: 'rejected', 'disabled', ou 'null')
      console.error("Statut utilisateur non géré:", status);
      alert(t("unknownUserStatus"));
    }
  };
  // Fin de la logique de redirection

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert(t("passwordMismatch"));
      return;
    }
    if (!firstname || !lastname || !email || !phoneNumber || !city || !password) {
      alert(t("fillAllFields"));
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await sendEmailVerification(user);

      localStorage.setItem("firebase_uid", user.uid);

      const res = await fetch("http://localhost/sheikh-site/backend/sync-user.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          firstname,
          lastname,
          phone_number: phoneNumber,
          city,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert(t("registrationSuccess"));
        setMode("login");
      } else {
        console.error("Erreur d'insertion DB:", data.error);
        alert(t("registrationError") + (data.error || "Erreur lors de l'enregistrement en base de données."));
      }
    } catch (error) {
      console.error(error);
      alert(t("registrationError") + error.message);
    }
  };

  const handleEmailLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await user.reload();

      localStorage.setItem("firebase_uid", user.uid);

      if (!user.emailVerified && user.email !== "madarijalhikmainstitut@gmail.com") {
        console.log("🚫 Email non vérifié");
        alert(t("verifyEmail"));
        return;
      }

      console.log("✅ Firebase auth OK");

      const res = await fetch("http://localhost/sheikh-site/backend/sync-user.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log("[DEBUG] PHP Response:", data);

      handleUserResponse(data, user);
    } catch (error) {
      console.error("🔴 Erreur login:", error);
      if (error.code === "auth/invalid-credential") {
        alert(t("invalidCredentials"));
      } else {
        alert(t("loginError") + " " + error.message);
      }
    }
  };

  if (showPendingMessage) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.loginPendingSection}>
            <div className={styles.pendingIcon}>🕐</div>
            <h2 className={styles.loginPendingSectionH2}>{t("pendingApproval")}</h2>
            <p className={styles.loginPendingSectionP}>{t("approvalRequest")}</p>
            <p className={styles.loginPendingSectionP}>{t("approvalNotification")}</p>
            <button onClick={() => setShowPendingMessage(false)} className={styles.loginSecondaryBtn}>
              {t("backToLogin")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isLoginMode = mode === "login";
  const isRegisterMode = mode === "register";

  return (
    <div className={styles.loginContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.headerSection}>
          <div className={styles.logoContainer}>
            <img src={logo || "/placeholder.svg"} alt={t("appName")} className={styles.logo} />
          </div>
          <h1 className={styles.headerSectionH1}>{t("appName")}</h1>
          <h2 className={styles.headerSectionH2}>
            {t("login")} / {t("register")}
          </h2>

          <div className={styles.languageSwitcher}>
            <button onClick={() => changeLanguage(i18n.language === "ar" ? "fr" : "ar")} className={styles.langBtn}>
              {i18n.language === "ar" ? " Français" : "العربية"}
            </button>
          </div>
        </div>

        {/* Bouton temporaire pour créer le compte Sheikh - À SUPPRIMER après utilisation */}
        <button onClick={createSheikhAccount} className={styles.sheikhBtn} style={{ backgroundColor: "#ff6b6b", marginBottom: 20 }}>
          {t("createSheikhAccount")}
        </button>

        <div className={styles.formSection}>
          <div className={styles.modeButtons}>
            <button onClick={() => setMode("login")} className={isLoginMode ? styles.primaryBtn : styles.loginSecondaryBtn}>
              {t("login")}
            </button>
            <button onClick={() => setMode("register")} className={isRegisterMode ? styles.primaryBtn : styles.loginSecondaryBtn}>
              {t("register")}
            </button>
          </div>

          {isRegisterMode && (
            <div className={`${styles.modeContainer} ${styles.registerMode}`}>
              <h3 className={styles.modeContainerH3}>{t("register")}</h3>
              <div className={styles.formContainer}>
                <div className={styles.inputGroup}>
                  <input type="text" placeholder={t("firstname")} value={firstname} onChange={(e) => setFirstname(e.target.value)} className={styles.inputField} required />
                </div>

                <div className={styles.inputGroup}>
                  <input type="text" placeholder={t("lastname")} value={lastname} onChange={(e) => setLastname(e.target.value)} className={styles.inputField} required />
                </div>

                <div className={styles.inputGroup}>
                  <input type="email" placeholder={t("email")} value={email} onChange={(e) => setEmail(e.target.value)} className={styles.inputField} required />
                  <div className={styles.inputDecoration}></div>
                </div>

                <div className={styles.inputGroup}>
                  <input type="tel" placeholder={t("phoneNumber")} value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={styles.inputField} required />
                </div>

                <div className={styles.inputGroup}>
                  <input type="text" placeholder={t("city")} value={city} onChange={(e) => setCity(e.target.value)} className={styles.inputField} required />
                </div>

                <div className={styles.inputGroup}>
                  <input type="password" placeholder={t("password")} value={password} onChange={(e) => setPassword(e.target.value)} className={styles.inputField} required />
                  <div className={styles.inputDecoration}></div>
                </div>

                <div className={styles.inputGroup}>
                  <input type="password" placeholder={t("confirmPassword")} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={styles.inputField} required />
                  <div className={styles.inputDecoration}></div>
                </div>

                <div className={styles.formButtons}>
                  <button onClick={handleRegister} className={styles.primaryBtn}>
                    {t("registerBtn")}
                  </button>
                </div>
              </div>
            </div>
          )}

          {isLoginMode && (
            <div className={`${styles.modeContainer} ${styles.loginMode}`}>
              <h3 className={styles.modeContainerH3}>{t("login")}</h3>
              <div className={styles.formContainer}>
                <div className={styles.inputGroup}>
                  <input type="email" placeholder={t("email")} value={email} onChange={(e) => setEmail(e.target.value)} className={styles.inputField} required />
                  <div className={styles.inputDecoration}></div>
                </div>
                <div className={styles.inputGroup}>
                  <input type="password" placeholder={t("password")} value={password} onChange={(e) => setPassword(e.target.value)} className={styles.inputField} required />
                  <div className={styles.inputDecoration}></div>
                </div>
                <div className={styles.formButtons}>
                  <button onClick={handleEmailLogin} className={styles.primaryBtn}>
                    {t("loginBtn")}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;