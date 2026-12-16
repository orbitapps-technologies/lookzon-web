import "../../app/legal.css";
import Link from "next/link";
import { Brand } from "../landing/shared";
import { LEGAL_UPDATED, POLICIES, getPolicy } from "../../lib/legal";
import { pageMeta } from "../../lib/site";

/** Full legal policy page, using the site's existing .legal-page styling. */
export function LegalDoc({ slug }: { slug: string }) {
  const policy = getPolicy(slug);
  return (
    <main className="legal-page">
      <Brand />
      <span className="kicker">Last updated · {LEGAL_UPDATED}</span>
      <h1>{policy.title}</h1>
      <p className="legal-intro">{policy.intro}</p>
      {policy.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {s.b && s.b.length > 0 && (
            <ul className="legal-list">
              {s.b.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <nav className="legal-more" aria-label="Other policies">
        {POLICIES.filter((p) => p.slug !== slug).map((p) => (
          <Link key={p.slug} href={p.href}>
            {p.title}
          </Link>
        ))}
        <Link href="/contact">Contact us</Link>
      </nav>
      <Link className="text-link" href="/">
        Back to home ↗
      </Link>
    </main>
  );
}

export function legalMeta(slug: string) {
  const p = getPolicy(slug);
  return pageMeta({ title: p.title, description: p.short, path: p.href });
}
