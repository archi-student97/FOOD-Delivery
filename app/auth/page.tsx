"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { loginUser, signupUser } from "@/lib/api";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    setIsSubmitting(true);
    setMessage("");

    try {
      if (mode === "login") {
        await loginUser({ email, password });
        setMessage("Mock login successful. Backend auth can plug in here.");
      } else {
        await signupUser({ name, email, password });
        setMessage("Mock signup successful. You can now login.");
      }
      event.currentTarget.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md pb-12">
      <Card className="space-y-5 p-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-900">
            {mode === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">UI-only auth flow with API-ready structure</p>
        </div>

        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "login" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "signup" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
            onClick={() => setMode("signup")}
            type="button"
          >
            Signup
          </button>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          {mode === "signup" ? <Input id="name" name="name" label="Name" required /> : null}
          <Input id="email" name="email" label="Email" type="email" required />
          <Input id="password" name="password" label="Password" type="password" required />
          <Button className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
          </Button>
        </form>

        {message ? <p className="text-center text-sm text-slate-600">{message}</p> : null}
      </Card>
    </div>
  );
}
