import { connectDB } from "./db";
import { Experience, Profile, Project, SkillGroup } from "./models";
import {
  achievements as defaultAchievements,
  contact as defaultContact,
  education as defaultEducation,
  experience as defaultExperience,
  languages as defaultLanguages,
  projects as defaultProjects,
  skills as defaultSkills,
  type Project as ProjectData,
} from "./data";

export type SiteContent = {
  contact: typeof defaultContact;
  projects: ProjectData[];
  skills: typeof defaultSkills;
  experience: typeof defaultExperience;
  education: typeof defaultEducation;
  achievements: string[];
  languages: typeof defaultLanguages;
  /** False when rendering the built-in defaults (database unreachable/empty). */
  fromDatabase: boolean;
};

const defaults: SiteContent = {
  contact: defaultContact,
  projects: defaultProjects,
  skills: defaultSkills,
  experience: defaultExperience,
  education: defaultEducation,
  achievements: defaultAchievements,
  languages: defaultLanguages,
  fromDatabase: false,
};

/**
 * Load site content from MongoDB, falling back to the defaults in
 * `lib/data.ts` per collection — so a fresh or unreachable database never
 * blanks the public site.
 */
export async function getContent(): Promise<SiteContent> {
  try {
    await connectDB();
    const [profile, projects, skills, experience] = await Promise.all([
      Profile.findOne().lean(),
      Project.find().sort({ order: 1, _id: 1 }).lean(),
      SkillGroup.find().sort({ order: 1, _id: 1 }).lean(),
      Experience.find().sort({ order: 1, _id: 1 }).lean(),
    ]);

    return {
      contact: profile
        ? {
            name: profile.name,
            role: profile.role,
            location: profile.location,
            email: profile.email,
            phone: profile.phone,
            socials: (profile.socials ?? []).map((s) => ({
              label: s.label ?? "",
              href: s.href ?? "#",
            })),
          }
        : defaults.contact,
      education: profile?.education?.degree
        ? {
            degree: profile.education.degree,
            institution: profile.education.institution ?? "",
            period: profile.education.period ?? "",
            cgpa: profile.education.cgpa ?? "",
          }
        : defaults.education,
      achievements: profile?.achievements?.length
        ? profile.achievements
        : defaults.achievements,
      languages: profile?.languages?.length
        ? profile.languages.map((l) => ({
            name: l.name ?? "",
            level: l.level ?? "",
          }))
        : defaults.languages,
      projects: projects.length
        ? projects.map((p) => ({
            id: String(p._id),
            codename: p.codename,
            title: p.title,
            period: p.period,
            role: p.role,
            problem: p.problem,
            solution: p.solution,
            result: p.result,
            stack: p.stack ?? [],
            liveHref: p.liveHref,
            repoHref: p.repoHref,
          }))
        : defaults.projects,
      skills: skills.length
        ? skills.map((s) => ({ category: s.category, items: s.items ?? [] }))
        : defaults.skills,
      experience: experience.length
        ? experience.map((e) => ({
            company: e.company,
            role: e.role,
            period: e.period,
            points: e.points ?? [],
          }))
        : defaults.experience,
      fromDatabase: true,
    };
  } catch {
    return defaults;
  }
}
