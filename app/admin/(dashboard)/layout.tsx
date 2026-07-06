import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { isAuthenticated } from "@/lib/auth";
import { logout } from "../actions";

export const metadata: Metadata = {
  title: "Admin — Md Bakhtiar Fahim",
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/profile", label: "Profile & Contact" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/experience", label: "Experience" },
];

/** Every page in this group requires a valid admin session. */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-night">
      <header className="border-b-4 border-black bg-panel px-4 py-3 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-comic text-xl tracking-wider text-neon">
            HERO HQ
          </span>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-paper/80 hover:text-neon"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/"
              className="text-paper/80 hover:text-neon"
              target="_blank"
            >
              View site ↗
            </Link>
          </nav>
          <form action={logout} className="ml-auto">
            <button
              type="submit"
              className="cursor-pointer text-sm font-semibold text-danger-bright hover:text-danger"
            >
              Log out
            </button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 md:px-8">
        {children}
      </main>
    </div>
  );
}
