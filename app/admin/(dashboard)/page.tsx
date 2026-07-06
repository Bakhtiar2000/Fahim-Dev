import { isDbConnected } from "@/lib/db";
import { Experience, Profile, Project, SkillGroup } from "@/lib/models";
import { Panel, SaveButton, StatusBanner } from "@/components/admin/ui";
import { seedDefaults } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const connected = await isDbConnected();

  let counts: { projects: number; skills: number; experience: number; profile: boolean } | null =
    null;
  if (connected) {
    const [projects, skills, experience, profile] = await Promise.all([
      Project.countDocuments(),
      SkillGroup.countDocuments(),
      Experience.countDocuments(),
      Profile.exists({}),
    ]);
    counts = { projects, skills, experience, profile: Boolean(profile) };
  }

  return (
    <div className="space-y-6">
      <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
        OVERVIEW
      </h1>
      <StatusBanner saved={saved} error={error} />

      <Panel title="DATABASE">
        {connected ? (
          <p className="text-sm font-semibold text-victory">
            Connected to MongoDB.
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-paper/80">
            <span className="font-semibold text-danger-bright">
              Not connected.
            </span>{" "}
            Replace the dummy <code className="text-neon">MONGODB_URI</code> in{" "}
            <code className="text-neon">.env</code> with your real connection
            string, then restart the server. Until then the public site serves
            the built-in default content.
          </p>
        )}
      </Panel>

      {connected && counts ? (
        <>
          <Panel title="CONTENT">
            <ul className="grid grid-cols-2 gap-3 text-sm text-paper/85 md:grid-cols-4">
              <li className="rounded-md border-2 border-black bg-night p-3">
                <span className="block font-comic text-2xl text-neon">
                  {counts.projects}
                </span>
                Projects
              </li>
              <li className="rounded-md border-2 border-black bg-night p-3">
                <span className="block font-comic text-2xl text-neon">
                  {counts.skills}
                </span>
                Skill groups
              </li>
              <li className="rounded-md border-2 border-black bg-night p-3">
                <span className="block font-comic text-2xl text-neon">
                  {counts.experience}
                </span>
                Experience entries
              </li>
              <li className="rounded-md border-2 border-black bg-night p-3">
                <span className="block font-comic text-2xl text-neon">
                  {counts.profile ? "✓" : "—"}
                </span>
                Profile
              </li>
            </ul>
          </Panel>

          <Panel title="SEED DEFAULTS">
            <p className="mb-3 text-sm leading-relaxed text-paper/80">
              Copy the built-in default content (the data currently shown on
              the public site) into the database. Only fills collections that
              are still empty — it never overwrites your edits.
            </p>
            <form action={seedDefaults}>
              <SaveButton>SEED DATABASE</SaveButton>
            </form>
          </Panel>
        </>
      ) : null}
    </div>
  );
}
