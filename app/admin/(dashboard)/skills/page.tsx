import { isDbConnected } from "@/lib/db";
import { SkillGroup } from "@/lib/models";
import {
  Area,
  DangerButton,
  DbDownNotice,
  Field,
  Panel,
  SaveButton,
  StatusBanner,
} from "@/components/admin/ui";
import { deleteSkillGroup, saveSkillGroup } from "../../actions";

export const dynamic = "force-dynamic";

function SkillGroupForm({
  group,
}: {
  group?: { _id: unknown; category: string; items: string[]; order: number };
}) {
  return (
    <Panel title={group ? group.category.toUpperCase() : "NEW SKILL GROUP"}>
      <form action={saveSkillGroup} className="grid gap-3 md:grid-cols-2">
        {group ? <input type="hidden" name="id" value={String(group._id)} /> : null}
        <Field label="Category" name="category" defaultValue={group?.category} placeholder="Frameworks & Libraries" />
        <Field label="Order" name="order" type="number" defaultValue={group?.order ?? 0} />
        <div className="md:col-span-2">
          <Area
            label="Skills"
            name="items"
            rows={2}
            defaultValue={group?.items.join(", ")}
            hint="Comma-separated, e.g. React, Next.js, Redux"
          />
        </div>
        <div className="flex gap-3">
          <SaveButton />
          {group ? <DangerButton formAction={deleteSkillGroup} /> : null}
        </div>
      </form>
    </Panel>
  );
}

export default async function AdminSkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const connected = await isDbConnected();

  return (
    <div className="space-y-6">
      <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
        SKILLS
      </h1>
      <StatusBanner saved={saved} error={error} />
      {!connected ? (
        <DbDownNotice />
      ) : (
        <>
          {(await SkillGroup.find().sort({ order: 1, _id: 1 }).lean()).map(
            (g) => (
              <SkillGroupForm key={String(g._id)} group={g} />
            ),
          )}
          <SkillGroupForm />
        </>
      )}
    </div>
  );
}
