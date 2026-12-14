import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  EyeIcon,
  EyeSlashIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";

import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/auth-schema";

import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRegisterMutation } from "../../../state/api/authApi";
import { getErrorMessage } from "../../../lib/getErrorMessage";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const errorVariants: Variants = {
  hidden: { opacity: 0, y: -4, height: 0 },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    y: -4,
    height: 0,
    transition: { duration: 0.15 },
  },
};

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [registerMutation, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  const onSubmit = async (values: RegisterFormValues) => {

    try {
      await registerMutation(values).unwrap();
      toast.success("Registration successful", {
        description: "Backend response received successfully.",
      });
       navigate("/login", { replace: true });
    } catch (error: unknown) {
      const message = getErrorMessage(error);

      toast.error("Registration failed", {
        description: message,
      });

      console.error("Registration error:", error);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="mb-4 md:mb-8">
        <p className="mb-1.5 md:mb-2 text-xs md:text-sm font-medium text-blue-600">
          Get started
        </p>

        <h2 className="text-xl md:text-3xl font-bold tracking-tight">
          Create your account
        </h2>

        <p className="mt-1.5 md:mt-2 text-xs md:text-sm text-slate-500">
          Enter your details to get started with Ledger-Pay.
        </p>
      </motion.div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3.5 md:space-y-5"
      >
        {/* Name */}
        <motion.div variants={itemVariants} className="space-y-1.5 md:space-y-2">
          <Label htmlFor="name" className="text-xs md:text-sm">
            Name
          </Label>

          <Input
            id="name"
            placeholder="John"
            autoComplete="name"
            {...register("name")}
            aria-invalid={!!errors.name}
            className="h-8 md:h-12 text-xs md:text-sm transition-shadow focus-visible:ring-2 focus-visible:ring-blue-600/20"
          />

          <AnimatePresence mode="wait">
            {errors.name && (
              <motion.p
                key="name-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-xs md:text-sm text-red-600"
              >
                {errors.name.message}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Email */}
        <motion.div variants={itemVariants} className="space-y-1.5 md:space-y-2">
          <Label htmlFor="email" className="text-xs md:text-sm">
            Email address
          </Label>

          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            className="h-8 md:h-12 text-xs md:text-sm transition-shadow focus-visible:ring-2 focus-visible:ring-blue-600/20"
          />

          <AnimatePresence mode="wait">
            {errors.email && (
              <motion.p
                key="email-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-xs md:text-sm text-red-600"
              >
                {errors.email.message}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Password */}
        <motion.div variants={itemVariants} className="space-y-1.5 md:space-y-2">
          <Label htmlFor="password" className="text-xs md:text-sm">
            Password
          </Label>

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              autoComplete="new-password"
              {...register("password")}
              aria-invalid={!!errors.password}
              className="h-8 md:h-12 pr-10 md:pr-12 text-xs md:text-sm transition-shadow focus-visible:ring-2 focus-visible:ring-blue-600/20"
            />

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeSlashIcon className="h-4 w-4 md:h-5 md:w-5" />
              ) : (
                <EyeIcon className="h-4 w-4 md:h-5 md:w-5" />
              )}
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {errors.password && (
              <motion.p
                key="password-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-xs md:text-sm text-red-600"
              >
                {errors.password.message}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-[11px] md:text-xs text-slate-500">
            At least 8 characters, including uppercase, lowercase and a number.
          </p>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: isLoading ? 1 : 1.01 }}
          whileTap={{ scale: isLoading ? 1 : 0.985 }}
        >
          <Button
            type="submit"
            disabled={isLoading}
            className="group h-9 md:h-12 w-full bg-slate-950 text-xs md:text-sm hover:bg-slate-800"
          >
            {isLoading ? "Creating account..." : "Create account"}
            {!isLoading && (
              <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p
        variants={itemVariants}
        className="mt-6 md:mt-8 text-center text-xs md:text-sm text-slate-500"
      >
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
