import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import MainLayout from "./components/MainLayout";
import ConfirmModal from "./components/ConfirmModal";
import ToastNotice from "./components/ToastNotice";
import WelcomeModal from "./components/WelcomeModal";
import AdminConsolePage from "./pages/AdminConsolePage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import { primaryButton } from "./ui/theme";

const seedUsers = [
  { email: "admin@company.com", role: "admin" },
  { email: "analyst@company.com", role: "user" },
  { email: "ops@company.com", role: "user" },
];

export default function App() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(seedUsers);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const pushToast = (nextToast) => {
    const id = Date.now();
    setToast({ id, ...nextToast });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2600);
  };

  const title = useMemo(() => {
    if (view === "login") return "Deep Tech Security";
    if (view === "admin") return "Admin Security Console";
    return "Security Dashboard";
  }, [view]);

  const subtitle = useMemo(() => {
    if (view === "login") return "Enterprise-grade authentication and runtime visibility.";
    if (view === "admin") return "Privileged user controls and account governance.";
    return "Operational status, account profile, and privileged actions.";
  }, [view]);

  const handleLogin = (authUser) => {
    setUser(authUser);
    setView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setView("login");
    pushToast({
      type: "info",
      title: "Logged Out",
      message: "Your secure session has ended.",
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setUsers((prev) => prev.filter((u) => u.email !== deleteTarget.email));
    pushToast({
      type: "success",
      title: "User Removed",
      message: `${deleteTarget.email} was permanently deleted.`,
    });
    setDeleteTarget(null);
  };

  return (
    <MainLayout
      title={title}
      subtitle={subtitle}
      actions={
        user ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={primaryButton}
            onClick={handleLogout}
          >
            Logout
          </motion.button>
        ) : null
      }
    >
      {view === "login" ? (
        <LoginPage
          onLogin={handleLogin}
          onNotify={pushToast}
          onShowWelcome={() => setWelcomeOpen(true)}
        />
      ) : view === "admin" && user?.role === "admin" ? (
        <AdminConsolePage
          users={users}
          onBack={() => setView("dashboard")}
          onDeleteRequest={setDeleteTarget}
          onNotify={pushToast}
        />
      ) : (
        <DashboardPage
          user={user}
          onOpenAdmin={() => setView("admin")}
          onLogout={handleLogout}
          onNotify={pushToast}
        />
      )}

      <ToastNotice toast={toast} />

      <WelcomeModal isOpen={welcomeOpen} user={user} onClose={() => setWelcomeOpen(false)} />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Confirm Permanent Deletion"
        message={
          deleteTarget
            ? `Delete ${deleteTarget.email} permanently? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Permanently"
        cancelLabel="Cancel"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </MainLayout>
  );
}
