import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Activity from "@/components/sections/Activity";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { getGitHubProjects } from "@/lib/github";
import { getContributions } from "@/lib/contributions";

export const revalidate = 3600;

export default async function Home() {
  const [feed, days] = await Promise.all([getGitHubProjects(), getContributions()]);
  return (
    <>
      <Hero />
      <Skills />
      <Projects {...feed} />
      <Activity days={days} />
      <About />
      <Contact />
    </>
  );
}
