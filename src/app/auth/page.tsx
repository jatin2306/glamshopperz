"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/shop/layout";
import { useState } from "react";

export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "register">("login");
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-5xl px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div className="hidden md:block rounded-3xl overflow-hidden aspect-[4/5] relative">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
            className="absolute inset-0 h-full w-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <div className="text-xs tracking-widest">MEMBERS ONLY</div>
            <div className="font-display text-3xl font-semibold mt-2">
              Welcome to
              <br />
              the Bloom Club
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-8">
          <div className="inline-flex bg-secondary p-1 rounded-full">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition ${tab === t ? "bg-foreground text-background" : "text-muted-foreground"}`}
              >
                {t === "login" ? "Login" : "Register"}
              </button>
            ))}
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold">
            {tab === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tab === "login" ? "Sign in to continue shopping." : "Get 10% off your first order."}
          </p>

          <div className="mt-6 space-y-3">
            {tab === "register" && (
              <input
                className="w-full h-12 rounded-2xl border px-4 text-sm"
                placeholder="Full name"
              />
            )}
            <input
              className="w-full h-12 rounded-2xl border px-4 text-sm"
              placeholder="Email or mobile number"
            />
            <input
              type="password"
              className="w-full h-12 rounded-2xl border px-4 text-sm"
              placeholder="Password"
            />
            {tab === "login" && (
              <div className="text-right text-xs">
                <a href="#" className="text-primary font-medium">
                  Forgot password?
                </a>
              </div>
            )}
            <button className="w-full h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90">
              {tab === "login" ? "Sign in" : "Create account"}
            </button>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> or continue with{" "}
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="h-11 rounded-full border text-sm font-medium hover:border-primary">
              Google
            </button>
            <button className="h-11 rounded-full border text-sm font-medium hover:border-primary">
              Apple
            </button>
          </div>
          <div className="mt-6 text-center text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              ← Back to shop
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
