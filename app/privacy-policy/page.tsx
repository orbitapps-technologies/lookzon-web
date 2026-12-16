import "../legal.css";
import Link from "next/link";
import { Brand } from "../../components/landing/shared";
import { LegalDoc, legalMeta } from "../../components/legal/LegalDoc";

export const metadata = legalMeta("privacy-policy");

export function Legal({
  title,
  intro,
  sections,
  updated,
}: {
  title: string;
  intro: string;
  sections: string[][];
  updated?: string;
}) {
  return (
    <main className="legal-page">
      <Brand />
      <span className="kicker">{updated ? `Last updated · ${updated}` : "LOOKZON · 2026"}</span>
      <h1>{title}</h1>
      <p className="legal-intro">{intro}</p>
      {sections.map(([h, p]) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{p}</p>
        </section>
      ))}
      <Link className="text-link" href="/">
        Back to home ↗
      </Link>
    </main>
  );
}
export default function Privacy() {
  return <LegalDoc slug="privacy-policy" />;
}
