"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createSession,
  destroySession,
  isAuthenticated,
  verifyPassword,
} from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Experience, Profile, Project, SkillGroup } from "@/lib/models";
import {
  achievements as defaultAchievements,
  contact as defaultContact,
  education as defaultEducation,
  experience as defaultExperience,
  languages as defaultLanguages,
  projects as defaultProjects,
  skills as defaultSkills,
} from "@/lib/data";

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function login(formData: FormData): Promise<void> {
  const password = String(formData.get("password") ?? "");
  if (!verifyPassword(password)) {
    redirect("/admin/login?error=wrong-password");
  }
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

/** Server actions are reachable by direct POST — every mutation checks auth. */
async function requireAdmin(): Promise<void> {
  if (!(await isAuthenticated())) redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const str = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "").trim();

/** "a, b, c" → ["a","b","c"] */
const csv = (value: string) =>
  value.split(",").map((s) => s.trim()).filter(Boolean);

/** One entry per line */
const lines = (value: string) =>
  value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

/** "Label | value" per line → [{a, b}] */
const pipePairs = (value: string) =>
  lines(value).map((line) => {
    const [a = "", b = ""] = line.split("|").map((s) => s.trim());
    return { a, b };
  });

/**
 * Run a mutation, then revalidate the public site and the given admin path.
 * On database failure, redirects back with a banner instead of crashing.
 */
async function mutate(adminPath: string, fn: () => Promise<void>): Promise<void> {
  await requireAdmin();
  let failed = false;
  try {
    await connectDB();
    await fn();
  } catch {
    failed = true;
  }
  if (failed) redirect(`${adminPath}?error=db`);
  revalidatePath("/");
  revalidatePath(adminPath);
  redirect(`${adminPath}?saved=1`);
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export async function saveProject(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  const doc = {
    codename: str(formData, "codename"),
    title: str(formData, "title"),
    period: str(formData, "period"),
    role: str(formData, "role"),
    problem: str(formData, "problem"),
    solution: str(formData, "solution"),
    result: str(formData, "result"),
    stack: csv(str(formData, "stack")),
    liveHref: str(formData, "liveHref") || "#",
    repoHref: str(formData, "repoHref") || "#",
    order: Number(str(formData, "order")) || 0,
  };
  await mutate("/admin/projects", async () => {
    if (id) await Project.findByIdAndUpdate(id, doc);
    else await Project.create(doc);
  });
}

export async function deleteProject(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  await mutate("/admin/projects", async () => {
    await Project.findByIdAndDelete(id);
  });
}

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export async function saveSkillGroup(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  const doc = {
    category: str(formData, "category"),
    items: csv(str(formData, "items")),
    order: Number(str(formData, "order")) || 0,
  };
  await mutate("/admin/skills", async () => {
    if (id) await SkillGroup.findByIdAndUpdate(id, doc);
    else await SkillGroup.create(doc);
  });
}

export async function deleteSkillGroup(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  await mutate("/admin/skills", async () => {
    await SkillGroup.findByIdAndDelete(id);
  });
}

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export async function saveExperience(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  const doc = {
    company: str(formData, "company"),
    role: str(formData, "role"),
    period: str(formData, "period"),
    points: lines(str(formData, "points")),
    order: Number(str(formData, "order")) || 0,
  };
  await mutate("/admin/experience", async () => {
    if (id) await Experience.findByIdAndUpdate(id, doc);
    else await Experience.create(doc);
  });
}

export async function deleteExperience(formData: FormData): Promise<void> {
  const id = str(formData, "id");
  await mutate("/admin/experience", async () => {
    await Experience.findByIdAndDelete(id);
  });
}

// ---------------------------------------------------------------------------
// Profile (contact info, education, achievements, languages — singleton)
// ---------------------------------------------------------------------------

export async function saveProfile(formData: FormData): Promise<void> {
  const doc = {
    name: str(formData, "name"),
    role: str(formData, "role"),
    location: str(formData, "location"),
    email: str(formData, "email"),
    phone: str(formData, "phone"),
    socials: pipePairs(str(formData, "socials")).map(({ a, b }) => ({
      label: a,
      href: b || "#",
    })),
    education: {
      degree: str(formData, "degree"),
      institution: str(formData, "institution"),
      period: str(formData, "eduPeriod"),
      cgpa: str(formData, "cgpa"),
    },
    achievements: lines(str(formData, "achievements")),
    languages: pipePairs(str(formData, "languages")).map(({ a, b }) => ({
      name: a,
      level: b,
    })),
  };
  await mutate("/admin/profile", async () => {
    await Profile.findOneAndUpdate({}, doc, { upsert: true });
  });
}

// ---------------------------------------------------------------------------
// Seed — copy the built-in defaults into empty collections
// ---------------------------------------------------------------------------

export async function seedDefaults(): Promise<void> {
  await mutate("/admin", async () => {
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(
        defaultProjects.map((p, i) => ({ ...p, order: i })),
      );
    }
    if ((await SkillGroup.countDocuments()) === 0) {
      await SkillGroup.insertMany(
        defaultSkills.map((s, i) => ({ ...s, order: i })),
      );
    }
    if ((await Experience.countDocuments()) === 0) {
      await Experience.insertMany(
        defaultExperience.map((e, i) => ({ ...e, order: i })),
      );
    }
    if (!(await Profile.findOne())) {
      await Profile.create({
        ...defaultContact,
        education: defaultEducation,
        achievements: defaultAchievements,
        languages: defaultLanguages,
      });
    }
  });
}
