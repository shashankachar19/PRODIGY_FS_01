import { motion } from "framer-motion";
import { glass, input, primaryButton } from "../ui/theme";

export default function LoginPage({ onLogin, onNotify, onShowWelcome }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    if (password.length < 6) {
      onNotify({
        type: "error",
        title: "Login Failed",
        message: "Password must be at least 6 characters long.",
      });
      return;
    }

    if (!email.endsWith("@company.com")) {
      onNotify({
        type: "error",
        title: "Unauthorized Domain",
        message: "Use your @company.com account to access this console.",
      });
      return;
    }

    const role = email.includes("admin") ? "admin" : "user";
    onLogin({ email, role, name: role === "admin" ? "Admin User" : "Security User" });
    onNotify({
      type: "success",
      title: "Login Successful",
      message: "Authentication complete. Redirecting to dashboard.",
    });
    onShowWelcome();
  };

  return (
    <div className="grid place-items-center py-16">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onSubmit={handleSubmit}
        className={`${glass} w-full max-w-md space-y-5 p-8`}
      >
        <div>
          <h2 className="text-2xl font-semibold text-white">Secure Login</h2>
          <p className="mt-2 text-slate-300">Access the Deep Tech security console.</p>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="admin@company.com" className={input} />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="password">
            Password
          </label>
          <input id="password" name="password" type="password" required placeholder="********" className={input} />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`${primaryButton} w-full`}
        >
          Login
        </motion.button>
      </motion.form>
    </div>
  );
}
