import type { Metadata } from "next";
import AccountView from "@/components/AccountView";

export const metadata: Metadata = { title: "My account" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-14">
      <AccountView />
    </div>
  );
}
