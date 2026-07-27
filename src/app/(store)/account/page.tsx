import type { Metadata } from "next";
import { MapPin, Edit } from "lucide-react";

export const metadata: Metadata = {
  title: "Profile",
};

export default function AccountPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border p-6 bg-card">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Personal details</h2>
          <button className="text-sm text-primary inline-flex items-center gap-1">
            <Edit className="h-3.5 w-3.5" /> Edit
          </button>
        </div>
        <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
          {[
            ["Full name", "Ananya Sharma"],
            ["Email", "ananya@glamshopperz.com"],
            ["Mobile", "+91 98765 43210"],
            ["Date of birth", "12 May, 1996"],
            ["Gender", "Female"],
            ["Language", "English"],
          ].map(([l, v]) => (
            <div key={l}>
              <div className="text-xs text-muted-foreground">{l}</div>
              <div className="mt-1 font-medium">{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border p-6 bg-card">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Addresses</h2>
          <button className="text-sm text-primary">+ Add new</button>
        </div>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {[
            { tag: "HOME", addr: "12 Green Meadow Apt, Bandra West, Mumbai — 400050" },
            { tag: "WORK", addr: "Office 402, Godrej BKC, Bandra East, Mumbai — 400051" },
          ].map((a) => (
            <div key={a.tag} className="rounded-2xl border p-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-bold tracking-wider border rounded-full px-2 py-0.5">
                  {a.tag}
                </span>
              </div>
              <div className="text-sm mt-2">{a.addr}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border p-6 bg-card">
        <h2 className="font-semibold">Preferences</h2>
        <div className="mt-4 space-y-3 text-sm">
          {["Email me new drops", "SMS updates on orders", "WhatsApp exclusive offers"].map(
            (p, i) => (
              <label key={p} className="flex items-center justify-between">
                <span>{p}</span>
                <input type="checkbox" defaultChecked={i < 2} className="h-5 w-9 accent-primary" />
              </label>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
