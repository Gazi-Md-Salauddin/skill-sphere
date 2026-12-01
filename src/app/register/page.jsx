
"use client";

import React, { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { FaGoogle } from "react-icons/fa";
import {
  User,
  Mail,
  Lock,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Loader2,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

const RegisterPage = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (loading || googleLoading) return;

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const image = formData.get("image")?.toString().trim();
    const password = formData.get("password")?.toString();

    if (!name || !email || !password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        image: image || undefined,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      if (data) {
        toast.success("Registration successful!");
        router.push("/login");
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (loading || googleLoading) return;

    try {
      setGoogleLoading(true);

      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google registration failed.");
        setGoogleLoading(false);
      }
    } catch (error) {
      console.error("Google registration error:", error);
      toast.error("Unable to continue with Google.");
      setGoogleLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-base-100 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-base-300 bg-base-200 p-6 shadow-xl sm:p-8">

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-500">
              <UserPlus size={28} />
            </div>

            <h1 className="text-3xl font-bold">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-base-content/60">
              Sign up to get started with your account
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={onSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <div className="relative">

                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="input w-full pl-11"
                  disabled={loading || googleLoading}
                />
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <div className="relative">

                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                  className="input w-full pl-11"
                  disabled={loading || googleLoading}
                />
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
                />
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label htmlFor="image" className="mb-2 block text-sm font-medium">
                Profile Image URL
                <span className="ml-1 text-base-content/50">(Optional)</span>
              </label>

              <div className="relative">

                <input
                  id="image"
                  type="url"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  className="input w-full pl-11"
                  disabled={loading || googleLoading}
                />
                <ImageIcon
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium">
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className="input w-full pl-11 pr-12"
                  disabled={loading || googleLoading}
                />
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-base-content/50">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading || googleLoading}
              className="btn w-full border-none bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Create Account
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-base-300" />

            <span className="text-xs font-medium text-base-content/50">
              OR CONTINUE WITH
            </span>

            <div className="h-px flex-1 bg-base-300" />
          </div>

          {/* Google Registration */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading || googleLoading}
            className="btn btn-outline w-full"
          >
            {googleLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <FaGoogle className="text-red-500" />
            )}

            {googleLoading
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          {/* Login Link */}
          <p className="mt-7 text-center text-sm text-base-content/70">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-purple-500 hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
