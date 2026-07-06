import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/**
 * Content collections managed from /admin.
 * Shapes mirror the defaults in `lib/data.ts` so the two are interchangeable.
 */

const ProjectSchema = new Schema({
  codename: { type: String, required: true },
  title: { type: String, required: true },
  period: { type: String, default: "" },
  role: { type: String, default: "" },
  problem: { type: String, default: "" },
  solution: { type: String, default: "" },
  result: { type: String, default: "" },
  stack: { type: [String], default: [] },
  liveHref: { type: String, default: "#" },
  repoHref: { type: String, default: "#" },
  order: { type: Number, default: 0 },
});

const SkillGroupSchema = new Schema({
  category: { type: String, required: true },
  items: { type: [String], default: [] },
  order: { type: Number, default: 0 },
});

const ExperienceSchema = new Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  period: { type: String, default: "" },
  points: { type: [String], default: [] },
  order: { type: Number, default: 0 },
});

/** Singleton document: contact info, education, achievements, languages. */
const ProfileSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, default: "" },
  location: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  socials: { type: [{ label: String, href: String, _id: false }], default: [] },
  education: {
    degree: { type: String, default: "" },
    institution: { type: String, default: "" },
    period: { type: String, default: "" },
    cgpa: { type: String, default: "" },
  },
  achievements: { type: [String], default: [] },
  languages: { type: [{ name: String, level: String, _id: false }], default: [] },
});

export type ProjectDoc = InferSchemaType<typeof ProjectSchema>;
export type SkillGroupDoc = InferSchemaType<typeof SkillGroupSchema>;
export type ExperienceDoc = InferSchemaType<typeof ExperienceSchema>;
export type ProfileDoc = InferSchemaType<typeof ProfileSchema>;

// Reuse compiled models across hot reloads
export const Project: Model<ProjectDoc> =
  mongoose.models.Project ?? mongoose.model("Project", ProjectSchema);
export const SkillGroup: Model<SkillGroupDoc> =
  mongoose.models.SkillGroup ?? mongoose.model("SkillGroup", SkillGroupSchema);
export const Experience: Model<ExperienceDoc> =
  mongoose.models.Experience ?? mongoose.model("Experience", ExperienceSchema);
export const Profile: Model<ProfileDoc> =
  mongoose.models.Profile ?? mongoose.model("Profile", ProfileSchema);
