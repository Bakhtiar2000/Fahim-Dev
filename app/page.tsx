import Navbar from "@/components/Navbar";
import Story from "@/components/story/Story";
import CaseFiles from "@/components/portfolio/CaseFiles";
import Chronicles from "@/components/portfolio/Chronicles";
import Skills from "@/components/portfolio/Skills";
import Education from "@/components/portfolio/Education";
import ContactFooter from "@/components/portfolio/ContactFooter";
import { getContent } from "@/lib/content";

// Static with periodic refresh; admin actions also revalidate this page
// immediately via revalidatePath("/") after every save.
export const revalidate = 3600;

export default async function Home() {
  const content = await getContent();

  return (
    <main className="flex-1">
      <Navbar />

      {/* Chapters 1–3 + persistent rescue CTA (client, GSAP-driven) */}
      <Story />

      {/* The actual portfolio (server-rendered from MongoDB, with built-in
          defaults as fallback while the database is not connected) */}
      <CaseFiles projects={content.projects} />
      <Chronicles experience={content.experience} />
      <Skills skills={content.skills} />
      <Education
        education={content.education}
        achievements={content.achievements}
        languages={content.languages}
      />
      <ContactFooter contact={content.contact} />
    </main>
  );
}
