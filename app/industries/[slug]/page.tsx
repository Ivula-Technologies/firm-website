import { industryPhoto } from "@/lib/media";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Cta, PageHero, PostCard, SectionHead } from "@/components/ui";
import { getIndustry, getService, industries, posts } from "@/lib/content";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return { title: ind.title, description: ind.seo, alternates: { canonical: `/industries/${ind.slug}` } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const related = posts.filter((p) => p.services.some((s) => ind.services.includes(s))).slice(0, 3);
  const others = industries.filter((i) => i.slug !== ind.slug);
  return (
    <>
      <PageHero photo={industryPhoto[ind.title]} eyebrow="Industries" title={ind.title} text={ind.summary}>
        <div className="hero__actions" style={{ marginTop: 28, marginBottom: 0 }}>
          <Link href="/request-a-proposal" className="btn btn--gold">Request a proposal <Icon name="arrow-right" size={18} /></Link>
          <Link href="/contact" className="btn btn--glass">Ask a question</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we help" title="Where we make the difference" />
          <div className="svc-grid svc-grid--two">
            {ind.needs.map((x) => (
              <div key={x.title} className="svc-item reveal">
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
          <h2 className="ind-page__h">Services that help</h2>
          <ul className="pills">
            {ind.services.map((slug) => {
              const s = getService(slug);
              return s ? <li key={slug}><Link href={`/services/${slug}`}>{s.title}</Link></li> : null;
            })}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHead eyebrow="Insights" title="Worth reading" />
            <div className="posts">
              {related.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="ind-page__h">Other industries</h2>
          <ul className="pills">
            {others.map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}`}>{i.title}</Link></li>)}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
