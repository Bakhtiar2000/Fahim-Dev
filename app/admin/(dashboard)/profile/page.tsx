import { isDbConnected } from "@/lib/db";
import { Profile } from "@/lib/models";
import {
  contact as defaultContact,
  education as defaultEducation,
  achievements as defaultAchievements,
  languages as defaultLanguages,
} from "@/lib/data";
import {
  Area,
  DbDownNotice,
  Field,
  Panel,
  SaveButton,
  StatusBanner,
} from "@/components/admin/ui";
import { saveProfile } from "../../actions";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const connected = await isDbConnected();

  if (!connected) {
    return (
      <div className="space-y-6">
        <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
          PROFILE & CONTACT
        </h1>
        <StatusBanner saved={saved} error={error} />
        <DbDownNotice />
      </div>
    );
  }

  // Pre-fill with defaults so the first save starts from the current content
  const profile = await Profile.findOne().lean();
  const contact = profile ?? { ...defaultContact };
  const education = profile?.education?.degree
    ? profile.education
    : defaultEducation;
  const achievements = profile?.achievements?.length
    ? profile.achievements
    : defaultAchievements;
  const languages = profile?.languages?.length
    ? profile.languages
    : defaultLanguages;
  const socials = profile?.socials?.length
    ? profile.socials
    : defaultContact.socials;

  return (
    <div className="space-y-6">
      <h1 className="font-comic text-4xl text-paper [text-shadow:3px_3px_0_#000]">
        PROFILE & CONTACT
      </h1>
      <StatusBanner saved={saved} error={error} />

      <form action={saveProfile} className="space-y-6">
        <Panel title="CONTACT INFO">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Name" name="name" defaultValue={contact.name} />
            <Field label="Role" name="role" defaultValue={contact.role} />
            <Field label="Location" name="location" defaultValue={contact.location} />
            <Field label="Email" name="email" type="email" defaultValue={contact.email} />
            <Field label="Phone" name="phone" defaultValue={contact.phone} />
            <div className="md:col-span-2">
              <Area
                label="Social links"
                name="socials"
                rows={4}
                defaultValue={socials
                  .map((s) => `${s.label} | ${s.href}`)
                  .join("\n")}
                hint="One per line: Label | https://url"
              />
            </div>
          </div>
        </Panel>

        <Panel title="EDUCATION">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Degree" name="degree" defaultValue={education.degree ?? ""} />
            <Field label="Institution" name="institution" defaultValue={education.institution ?? ""} />
            <Field label="Period" name="eduPeriod" defaultValue={education.period ?? ""} />
            <Field label="CGPA" name="cgpa" defaultValue={education.cgpa ?? ""} />
          </div>
        </Panel>

        <Panel title="ACHIEVEMENTS & LANGUAGES">
          <div className="grid gap-3 md:grid-cols-2">
            <Area
              label="Achievements"
              name="achievements"
              rows={4}
              defaultValue={achievements.join("\n")}
              hint="One per line"
            />
            <Area
              label="Languages"
              name="languages"
              rows={4}
              defaultValue={languages
                .map((l) => `${l.name} | ${l.level}`)
                .join("\n")}
              hint="One per line: Name | Level"
            />
          </div>
        </Panel>

        <SaveButton>SAVE PROFILE</SaveButton>
      </form>
    </div>
  );
}
