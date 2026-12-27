import { ArrowUp } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { siteConfig } from "@/lib/data";

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href={siteConfig.github} target="_blank" rel="noreferrer">
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
        <FaLinkedinIn />
      </a>
      <a aria-label="X" href={siteConfig.twitter} target="_blank" rel="noreferrer">
        <FaXTwitter />
      </a>
      <a aria-label="Instagram" href={siteConfig.instagram} target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Renish R</span>
      <Socials />
      <a href="#home">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
