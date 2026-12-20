import { experience, projects, site, socials, whatIDo } from "@/portfolio";

export const dynamic = "force-static";

// Plain-text summary for AI assistants (llmstxt.org).
export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    "",
    `${site.role} based in ${site.location}. Currently ${experience[0].role} at ${experience[0].company}.`,
    "",
    "## Skills",
    ...whatIDo.map((g) => `- ${g.title}: ${g.points.join("; ")}`),
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.name}](${site.url}/projects/${p.slug}/): ${p.tagline}`),
    "",
    "## Links",
    `- [Resume](${site.url}/resume/)`,
    `- [GitHub](${socials.github})`,
    `- [LinkedIn](${socials.linkedin})`,
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
