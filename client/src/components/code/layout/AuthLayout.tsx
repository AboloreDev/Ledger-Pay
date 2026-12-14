
import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Brand panel */}
        <div className="relative hidden flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl font-bold tracking-tight">
              Ledger<span className="text-blue-400">Pay</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-lg"
          >
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
              Payment infrastructure
            </p>

            <h2 className="text-4xl font-semibold leading-tight xl:text-5xl">
              Payments you can trust.
              <span className="text-slate-400">
                {" "}Every transaction accounted for.
              </span>
            </h2>

            <p className="mt-6 max-w-md leading-7 text-slate-400">
              Manage payments, track transactions and maintain
              financial visibility with Ledger-Pay.
            </p>
          </motion.div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Ledger-Pay. All rights reserved.
          </p>
        </div>

        {/* Form panel */}
        <div className="flex min-h-screen items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <div className="mb-10 lg:hidden">
              <h1 className="text-2xl font-bold">
                Ledger<span className="text-blue-600">Pay</span>
              </h1>
            </div>

            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
