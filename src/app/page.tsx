import Lab from "@/components/sections/Lab";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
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
      <Hero {...feed} days={days} />
      <Projects {...feed} />
      <Lab />
      <Activity days={days} />
      <About />
      <Contact />
    </>
  );
}
