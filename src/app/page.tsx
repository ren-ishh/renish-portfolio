import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { getGitHubProjects } from "@/lib/github";

export const revalidate = 3600;

export default async function Home() {
  const feed = await getGitHubProjects();
  return (
    <>
      <Hero />
      <Projects {...feed} />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
