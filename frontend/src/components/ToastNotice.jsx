import { AnimatePresence, motion } from "framer-motion";
import { messageTone, popupGlass } from "../ui/theme";

const iconMap = {
  success: "OK",
  error: "!",
  info: "i",
};

export default function ToastNotice({ toast }) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 w-full max-w-sm">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto ${popupGlass} ${messageTone[toast.type] || messageTone.info} p-4`}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/40 text-xs font-semibold">
                {iconMap[toast.type] || iconMap.info}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{toast.title}</p>
                <p className="mt-1 text-sm text-slate-300">{toast.message}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
