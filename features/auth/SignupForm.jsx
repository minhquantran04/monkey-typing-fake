"use client";

import { useState } from "react";
import Link from "next/link";
import { signup } from "@/features/auth/actions";

export default function SignupForm({ error }) {
  const [confirmPassword, setConfirmPassword] = useState("");
  const [password, setPassword] = useState("");
  const mismatch = confirmPassword.length > 0 && password !== confirmPassword;

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-sm flex-col items-center gap-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Sign up
        </h1>

        <form
          action={signup}
          onSubmit={(e) => {
            if (password !== confirmPassword) {
              e.preventDefault();
            }
          }}
          className="flex w-full flex-col gap-4 rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900"
        >
          {error ? (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
              {error}
            </p>
          ) : null}

          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Email
            <input
              type="email"
              name="email"
              required
              className="rounded-lg border border-neutral-300 p-2.5 text-base outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Password
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-neutral-300 p-2.5 text-base outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Confirm password
            <input
              type="password"
              name="confirmPassword"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="rounded-lg border border-neutral-300 p-2.5 text-base outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
            />
            {mismatch ? (
              <span className="text-xs font-normal text-red-600 dark:text-red-400">
                Passwords do not match
              </span>
            ) : null}
          </label>

          <button
            type="submit"
            disabled={mismatch}
            className="mt-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:disabled:bg-neutral-700 dark:disabled:text-neutral-400"
          >
            Sign up
          </button>

          <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
            Already have an account?{" "}
            <Link href="/login" className="font-medium underline">
              Login
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
