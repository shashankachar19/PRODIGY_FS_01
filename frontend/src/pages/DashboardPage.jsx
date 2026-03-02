import { motion } from "framer-motion";
import { dangerButton, glass, primaryButton } from "../ui/theme";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DashboardPage({ user, onOpenAdmin, onLogout, onNotify }) {
  const handleOpenAdmin = () => {
    onNotify({
      type: "info",
      title: "Admin Session",
      message: "Switching to privileged console.",
    });
    onOpenAdmin();
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid gap-6 md:grid-cols-2">
      <motion.section variants={item} whileHover={{ scale: 1.02 }} className={`${glass} p-6`}>
        <h3 className="text-xl font-semibold text-white">User Profile</h3>
        <p className="mt-2 text-slate-300">Account metadata and current session scope.</p>
        <dl className="mt-5 space-y-3 text-sm">
          <div>
            <dt className="text-slate-400">Name</dt>
            <dd className="text-white">{user.name}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Email</dt>
            <dd className="text-white">{user.email}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Role</dt>
            <dd className="text-white">{user.role}</dd>
          </div>
        </dl>
      </motion.section>

      <motion.section
        variants={item}
        whileHover={{ scale: 1.02 }}
        className={`${glass} p-6 ${user.role === "admin" ? "border-red-500/30" : ""}`}
      >
        <h3 className="text-xl font-semibold text-white">Admin Access</h3>
        <p className="mt-2 text-slate-300">
          {user.role === "admin"
            ? "Elevated permissions detected. Proceed with caution."
            : "No elevated permission assigned for this account."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {user.role === "admin" ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={dangerButton}
              onClick={handleOpenAdmin}
            >
              Open Admin Console
            </motion.button>
          ) : null}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={primaryButton}
            onClick={onLogout}
          >
            Logout
          </motion.button>
        </div>
      </motion.section>
    </motion.div>
  );
}
