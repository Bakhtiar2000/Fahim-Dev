import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { isAuthenticated } from "@/lib/auth";
import { login } from "../actions";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAuthenticated()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-night halftone px-4">
      <form
        action={login}
        className="comic-panel w-full max-w-sm bg-panel p-8 shadow-[8px_8px_0_#000]"
      >
        <p className="font-comic tracking-[0.3em] text-xs text-neon">
          RESTRICTED AREA
        </p>
        <h1 className="font-comic text-4xl text-paper mt-1 [text-shadow:3px_3px_0_#000]">
          HQ ACCESS
        </h1>

        <label className="mt-6 block text-sm">
          <span className="mb-1 block font-semibold text-paper/80">
            Password
          </span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="w-full rounded-md border-2 border-black bg-night px-3 py-2 text-paper outline-none focus:border-neon"
          />
        </label>

        {error ? (
          <p className="mt-3 text-sm font-semibold text-danger-bright">
            Wrong password. Try again.
          </p>
        ) : null}

        <button
          type="submit"
          className="comic-panel border-[3px] mt-6 w-full cursor-pointer bg-neon px-4 py-2 font-comic text-xl tracking-wider text-night hover:bg-neon-bright"
        >
          ENTER HQ
        </button>
      </form>
    </main>
  );
}
