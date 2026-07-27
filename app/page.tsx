import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { LogBookSection } from "@/components/LogBookSection";
import { ArsenalSection } from "@/components/ArsenalSection";
import { TreasuresSection } from "@/components/TreasuresSection";
import { HonorsSection } from "@/components/HonorsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getGitHubStats } from "@/lib/github";

export default async function Home() {
  const githubStats = await getGitHubStats();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="mx-auto max-w-content space-y-24 px-6 sm:space-y-32 sm:px-10">
          <LogBookSection />
          <ArsenalSection />
          <TreasuresSection />
          <HonorsSection />
          <ContactSection githubStats={githubStats} />
        </div>
      </main>
      <Footer />
    </>
  );
}
