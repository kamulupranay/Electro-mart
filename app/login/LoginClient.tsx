"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export function LoginClient({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const { continueAsGuest, isSessionReady, signIn, signOut, userMode, userName } = useCart();
  const [name, setName] = useState(userMode === "member" ? userName : "");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const displayName = name.trim();

    if (displayName.length < 2) {
      setMessage("Enter at least 2 characters for your display name.");
      return;
    }

    signIn(displayName);
    setMessage(`Welcome back, ${displayName}.`);
    router.push(redirectTo);
  }

  function handleGuest() {
    continueAsGuest();
    setName("");
    setMessage("Guest session enabled.");
    router.push(redirectTo);
  }

  function handleSignOut() {
    signOut();
    setName("");
    setMessage("You are signed out and browsing as Guest.");
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Account</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">Login and Guest User Handling</h1>
        <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Use a lightweight local session for this demo or continue shopping as a guest.
        </p>
      </header>

      <section className="mt-8 grid gap-5 md:grid-cols-2" aria-label="Login options">
        <form className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6" onSubmit={handleSubmit}>
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">Member session</h2>
          <label className="mt-5 block text-sm font-semibold text-slate-700">
            Display name
            <input
              autoComplete="name"
              className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              disabled={!isSessionReady}
              minLength={2}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alex"
              required
              type="text"
              value={name}
            />
          </label>
          <button
            className="mt-5 h-11 w-full rounded-md bg-emerald-600 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={!isSessionReady}
            type="submit"
          >
            Sign in
          </button>
          <button
            className="mt-3 h-11 w-full rounded-md border border-slate-300 text-sm font-bold text-slate-950 hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
            disabled={!isSessionReady}
            onClick={handleSignOut}
            type="button"
          >
            Sign out
          </button>
        </form>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">Guest checkout</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Guest mode keeps cart behavior available without requiring credentials, which is useful for public browsing.
          </p>
          <button
            className="mt-5 h-11 w-full rounded-md bg-slate-950 text-sm font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={!isSessionReady}
            onClick={handleGuest}
            type="button"
          >
            Continue as guest
          </button>
          <p className="mt-4 text-sm font-semibold text-slate-700">
            Current session: {isSessionReady ? (userMode === "member" ? userName : "Guest") : "Loading"}
          </p>
          {message ? <p className="mt-3 text-sm font-semibold text-emerald-700">{message}</p> : null}
          <Link className="mt-5 inline-flex text-sm font-bold text-emerald-700 hover:text-emerald-800" href="/products">
            Return to catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
