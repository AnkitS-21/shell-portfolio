import { useEffect } from "react";
import Terminal from "@/components/terminal/Terminal";
import { profile } from "@/lib/portfolio-data";

const Index = () => {
  useEffect(() => {
    document.title = `${profile.name} — Terminal Portfolio`;
    const meta =
      document.querySelector('meta[name="description"]') ||
      Object.assign(document.createElement("meta"), { name: "description" });
    meta.setAttribute(
      "content",
      `Terminal-style portfolio of ${profile.name} — ${profile.title}. Type commands to explore about, experience, projects, and contact.`
    );
    if (!meta.parentNode) document.head.appendChild(meta);

    const linkCanonical =
      document.querySelector('link[rel="canonical"]') ||
      Object.assign(document.createElement("link"), { rel: "canonical" });
    linkCanonical.setAttribute("href", window.location.origin + "/");
    if (!linkCanonical.parentNode) document.head.appendChild(linkCanonical);
  }, []);

  return (
    <main className="min-h-screen w-full flex items-center justify-center px-3 sm:px-6 py-6">
      <h1 className="sr-only">{profile.name} — Terminal Portfolio</h1>
      <Terminal />
    </main>
  );
};

export default Index;
