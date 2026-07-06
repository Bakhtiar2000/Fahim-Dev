import { isDbConnected } from "@/lib/db";
import { Project } from "@/lib/models";
import {
  Area,
  DangerButton,
  DbDownNotice,
  Field,
  Panel,
  SaveButton,
  StatusBanner,
} from "@/components/admin/ui";
import { deleteProject, saveProject } from "../../actions";

export const dynamic = "force-dynamic";

function ProjectForm({
  project,
}: {
  project?: {
    _id: unknown;
    codename: string;
    title: string;
    period: string;
    role: string;
    problem: string;
    solution: string;
    result: string;
    stack: string[];
    liveHref: string;
    repoHref: string;
    order: number;
  };
}) {
  return (
    <Panel title={project ? project.title.toUpperCase() : "NEW PROJECT"}>
      <form action={saveProject} className="grid gap-3 md:grid-cols-2">
        {project ? (
          <input type="hidden" name="id" value={String(project._id)} />
        ) : null}
        <Field label="Codename" name="codename" defaultValue={project?.codename} placeholder="CASE FILE #004" />
        <Field label="Title" name="title" defaultValue={project?.title} />
        <Field label="Period" name="period" defaultValue={project?.period} placeholder="Jan 2025 – Mar 2025" />
        <Field label="Role" name="role" defaultValue={project?.role} placeholder="Full Stack" />
        <div className="md:col-span-2">
          <Area label="Problem" name="problem" defaultValue={project?.problem} />
        </div>
        <div className="md:col-span-2">
          <Area label="Solution" name="solution" defaultValue={project?.solution} />
        </div>
        <div className="md:col-span-2">
          <Area label="Result" name="result" defaultValue={project?.result} />
        </div>
        <div className="md:col-span-2">
          <Area
            label="Stack"
            name="stack"
            rows={2}
            defaultValue={project?.stack.join(", ")}
            hint="Comma-separated, e.g. React.js, Prisma, JWT"
          />
        </div>
        <Field label="Live URL" name="liveHref" defaultValue={project?.liveHref} />
        <Field label="Repo URL" name="repoHref" defaultValue={project?.repoHref} />
        <Field label="Order" name="order" type="number" defaultValue={project?.order ?? 0} />
        <div className="flex items-end gap-3">
          <SaveButton />
          {project ? <DangerButton formAction={deleteProject} /> : null}
        </div>
      </form>
    </Panel>
  );
}

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const connected = await isDbConnected();

  return (
    <div className="space-y-6">
      <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
        PROJECTS
      </h1>
      <StatusBanner saved={saved} error={error} />
      {!connected ? (
        <DbDownNotice />
      ) : (
        <>
          {(await Project.find().sort({ order: 1, _id: 1 }).lean()).map((p) => (
            <ProjectForm key={String(p._id)} project={p} />
          ))}
          <ProjectForm />
        </>
      )}
    </div>
  );
}
