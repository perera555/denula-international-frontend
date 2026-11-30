import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <div className="relative mx-auto max-w-md px-6 pb-10 pt-14">
      <div className="floaty mx-auto mb-8 h-16 w-16 rotate-45 rounded-2xl bg-gradient-to-br from-blue to-sky-400 shadow-[0_20px_50px_-10px_rgba(124,92,255,0.7)]" />
      <h1 className="text-center text-4xl font-semibold">Join Denula</h1>
      <p className="mb-8 mt-2 text-center text-slate-600">
        Get a free membership card, earn points, and follow every request online.
      </p>
      <AuthForm mode="register" />
    </div>
  );
}
