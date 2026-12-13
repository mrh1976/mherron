import { featured, more } from "../work/caseStudies";
import { jobs } from "../experience/jobs";
import { faqs, SITE } from "../seo";

export const dynamic = "force-static";

export function GET() {
  const studies = [...featured, ...more]
    .map((c) => `- [${c.title}](${SITE}/work/${c.slug}): ${c.result ? c.result + ". " : ""}${c.overview[0] ?? ""}`)
    .join("\n");
  const roles = jobs.map((j) => `- ${j.role}, ${j.company} (${j.period}): ${j.achievements[0]}`).join("\n");
  const qa = faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");

  const body = `# Michael Herron

> Chicago based fractional CMO and marketing executive with 25+ years of experience. Former CMO at Kadena and Chain Global and Global Head of Marketing at Lukka. Builds AI powered marketing systems and marketing teams that grow revenue for SaaS, fintech, blockchain and growing small businesses. Runs Michael Herron LLC.

## Key facts
- Led marketing at Lukka through three funding rounds totaling about $178M as the valuation grew from $200M to over $1.3B in ten months; grew inbound leads 6x and scaled the team from 1 to 16 in 12 months.
- Led marketing and sales planning for the Tiffany & Co. NFTiff launch, which sold out all 250 passes in about 20 minutes and generated about $12.5M.
- Built Kadena's marketing organization to 10 people, led the #NewKadena rebrand and the Chainweb EVM launch with 75+ partners.
- Built a nine agent AI marketing system that replaced a four person freelance team at about 80% lower cost, with leads running 3x within 60 days.
- Inventor on U.S. Design Patent D516,146 and founder of Zero Friction Golf Tees, the winningest non wooden tee in PGA Tour history.
- Built U.S. Cellular's in house creative studio, saving over $2M in its first year; Cannes Lions shortlisted PSA and Webby Award honoree.

## Services
- Fractional CMO (${SITE}/fractional-cmo)
- AI marketing systems, AI agents and marketing automation (${SITE}/ai-marketing-systems)
- Fintech, crypto and Web3 marketing (${SITE}/fintech-marketing)
- Go to market and product launches
- Brand and positioning
- Marketing team building
- Websites and content
- Advisory

## Pages
- [Home](${SITE}): Overview, services, AI work, selected case studies, FAQ and contact.
- [Fractional CMO in Chicago](${SITE}/fractional-cmo): Part time executive marketing leadership, how engagements work and FAQ.
- [AI Marketing Systems](${SITE}/ai-marketing-systems): AI agent teams, knowledge assistants, content engines, SEO, AEO and GEO, with results.
- [Fintech and Web3 Marketing](${SITE}/fintech-marketing): Marketing leadership for fintech, crypto and Web3 companies that sell to institutions.
- [Work](${SITE}/work): All case studies.
- [Experience](${SITE}/experience): Full executive record for full time CMO and VP of Marketing roles.

## Case studies
${studies}

## Experience
${roles}

## FAQ
${qa}

## Contact
- Website contact form: ${SITE}/#contact
- LinkedIn: https://www.linkedin.com/in/mherron54
- Location: Chicago, IL
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
