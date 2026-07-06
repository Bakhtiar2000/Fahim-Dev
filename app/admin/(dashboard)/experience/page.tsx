import { isDbConnected } from "@/lib/db";
import { Experience } from "@/lib/models";
import {
  Area,
  DangerButton,
  DbDownNotice,
  Field,
  Panel,
  SaveButton,
  StatusBanner,
} from "@/components/admin/ui";
import { deleteExperience, saveExperience } from "../../actions";

export const dynamic = "force-dynamic";

function ExperienceForm({
  entry,
}: {
  entry?: {
    _id: unknown;
    company: string;
    role: string;
    period: string;
    points: string[];
    order: number;
  };
}) {
  return (
    <Panel title={entry ? entry.company.toUpperCase() : "NEW EXPERIENCE"}>
      <form action={saveExperience} className="grid gap-3 md:grid-cols-2">
        {entry ? <input type="hidden" name="id" value={String(entry._id)} /> : null}
        <Field label="Company" name="company" defaultValue={entry?.company} />
        <Field label="Role" name="role" defaultValue={entry?.role} />
        <Field label="Period" name="period" defaultValue={entry?.period} placeholder="Jan 2025 – Present" />
        <Field label="Order" name="order" type="number" defaultValue={entry?.order ?? 0} />
        <div className="md:col-span-2">
          <Area
            label="Highlights"
            name="points"
            rows={4}
            defaultValue={entry?.points.join("\n")}
            hint="One bullet point per line"
          />
        </div>
        <div className="flex gap-3">
          <SaveButton />
          {entry ? <DangerButton formAction={deleteExperience} /> : null}
        </div>
      </form>
    </Panel>
  );
}

export default async function AdminExperiencePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const connected = await isDbConnected();

  return (
    <div className="space-y-6">
      <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
        EXPERIENCE
      </h1>
      <StatusBanner saved={saved} error={error} />
      {!connected ? (
        <DbDownNotice />
      ) : (
        <>
          {(await Experience.find().sort({ order: 1, _id: 1 }).lean()).map(
            (e) => (
              <ExperienceForm key={String(e._id)} entry={e} />
            ),
          )}
          <ExperienceForm />
        </>
      )}
    </div>
  );
}
