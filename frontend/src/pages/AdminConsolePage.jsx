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

export default function AdminConsolePage({ users, onBack, onDeleteRequest, onNotify }) {
  const handleDeleteRequest = (user) => {
    onNotify({
      type: "error",
      title: "Danger Zone",
      message: `Deleting ${user.email} is permanent.`,
    });
    onDeleteRequest(user);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.section variants={item} whileHover={{ scale: 1.01 }} className={`${glass} border-red-500/30 p-6`}>
        <h3 className="text-2xl font-semibold text-white">Admin Console</h3>
        <p className="mt-2 text-slate-300">Restricted operations for privileged security administrators.</p>
      </motion.section>

      <motion.section variants={item} className={`${glass} overflow-hidden p-0`}>
        <div className="border-b border-white/10 px-6 py-4">
          <h4 className="text-lg font-semibold text-white">User Accounts</h4>
          <p className="text-sm text-slate-400">Review and manage account risk surface.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-white/5">
              <tr className="text-xs uppercase tracking-wide text-slate-400">
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.email} className="border-t border-white/10">
                  <td className="px-6 py-4 text-slate-200">{user.email}</td>
                  <td className="px-6 py-4 text-slate-300">{user.role}</td>
                  <td className="px-6 py-4 text-right">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={dangerButton}
                      onClick={() => handleDeleteRequest(user)}
                    >
                      Delete Permanently
                    </motion.button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      <motion.div variants={item}>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className={primaryButton} onClick={onBack}>
          Back to Dashboard
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
