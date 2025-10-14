import { Navigate } from "react-router-dom";

const norm = (v) => (v ? String(v).toLowerCase().trim() : undefined);

export default function ProtectedRoute({ user, userRole, requiredRole, children }) {
  const role = norm(userRole) || norm(localStorage.getItem("user_role"));
  const hasUid = !!localStorage.getItem("firebase_uid");
  const allowed = (Array.isArray(requiredRole) ? requiredRole : [requiredRole]).map(norm);

  console.debug("[PR] user?", !!user, "role:", role, "allowed:", allowed);

  // User is signing-in: wait instead of bouncing
  if (!user && hasUid) return <div style={{ textAlign: "center", marginTop: 50 }}>Chargement…</div>;
  if (!user) return <Navigate to="/" replace />;

  // Wait until role known (prevents redirect loop)
  if (!role) return <div style={{ textAlign: "center", marginTop: 50 }}>Chargement…</div>;

  if (!allowed.includes(role)) {
    console.warn("[PR] Access denied", { role, allowed });
    return <Navigate to="/" replace />;
  }
  return children;
}
