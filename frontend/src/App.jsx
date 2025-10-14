// App.jsx
"use client";

import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

import Login from "./login";
import DashboardAdmin from "./dashboard-admin";
import UserDashboard from "./UserDashboard";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  const [user, setUser] = useState(null);        // Firebase user object
  const [userRole, setUserRole] = useState(null); // "admin" | "sheikh" | "user"
  const [loading, setLoading] = useState(true);   // waiting for auth / role

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      // Fired when auth state changes
      if (!firebaseUser) {
        console.log("[App] Aucun utilisateur connecté.");
        setUser(null);
        setUserRole(null);
        setLoading(false);
        return;
      }

      console.log("[App] Utilisateur connecté:", firebaseUser.email || firebaseUser.uid);
      setUser(firebaseUser);

      // Read role from localStorage (set by login.jsx after PHP sync)
      const storedRole = localStorage.getItem("user_role");
      if (storedRole) {
        console.log("[App] Rôle trouvé dans localStorage:", storedRole);
        setUserRole(storedRole);
      } else {
        console.warn("[App] Rôle introuvable dans localStorage — restera null tant que Login ne l'écrit pas.");
        setUserRole(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center", marginTop: 50 }}>Chargement...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Login page (root '/') */}
        <Route
          path="/"
          element={
            <Login
              user={user}
              userRole={userRole}
              setUser={setUser}
              setUserRole={setUserRole}
            />
          }
        />

        {/* Admin / Sheikh dashboard */}
        <Route
          path="/dashboard-admin"
          element={
            <ProtectedRoute user={user} userRole={userRole} requiredRole={["admin", "sheikh"]}>
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />

        {/* User dashboard */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute user={user} userRole={userRole} requiredRole={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch-all -> go to login (root) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
