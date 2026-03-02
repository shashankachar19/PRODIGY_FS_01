import { AnimatePresence, motion } from "framer-motion";
import { popupGlass, successButton } from "../ui/theme";

export default function WelcomeModal({ isOpen, user, onClose }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`${popupGlass} border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] w-full max-w-md p-6`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white">Login Successful</h3>
            <p className="mt-2 text-slate-300">
              Welcome back, <span className="text-emerald-400">{user?.email}</span>.
            </p>
            <div className="mt-6 flex justify-end">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={successButton}
                onClick={onClose}
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
