import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Cta, SectionHead } from "@/components/ui";
import { HeroDeadline } from "@/components/HeroDeadline";
import { Deadlines } from "@/components/Tools";
import { HeroVideo } from "@/components/HeroVideo";
import { groups, industries, services, type Group } from "@/lib/content";
import { upcomingDeadlines } from "@/lib/deadlines";
import { site } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { industryPhoto } from "@/lib/media";


export default function Home() {
  const next = upcomingDeadlines()[0];

  return (
    <>
      <section className="vhero">
        <HeroVideo src={site.heroVideo} />
        <div className="vhero__shade" aria-hidden="true" />
        <div className="container vhero__inner">
          <p className="vhero__place">Accounting, tax, advisory and ESG. Nairobi.</p>
          <h1 className="vhero__title">Count what matters.</h1>
          <p className="vhero__text">{site.description}</p>
          <div className="vhero__actions">
            <Link href="/request-a-proposal" className="btn btn--gold btn--lg">Request a proposal</Link>
            <Link href="/services" className="btn btn--outline-light btn--lg">Our services</Link>
          </div>
        </div>
        <div className="vhero__foot">
          <div className="container vhero__facts">
            <p>{next && <HeroDeadline initial={next} />}</p>
            <p><span className="vhero__k">Response time</span><span className="vhero__v">We reply within one working day</span></p>
            <p><span className="vhero__k">Write to us</span><a className="vhero__v" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-head">
          <div>
            <h2 className="h-section">Three things every business must account for</h2>
            <p className="lede">Your money, your obligations and your impact. We help with all three, so you can get on with running the business.</p>
            <Link href="/services" className="link-arrow">All services <Icon name="arrow-right" size={16} /></Link>
          </div>
          <div className="groups">
            {(Object.keys(groups) as Group[]).map((g) => (
              <div key={g} className="group">
                <h3>{groups[g].label}</h3>
                <p>{groups[g].line}</p>
                <ul>
                  {services.filter((s) => s.group === g).map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container deadline-band">
          <div>
            <h2 className="h-section">KRA deadlines, counted down</h2>
            <p className="lede">The filing and payment dates Kenyan businesses miss most, in Nairobi time. Use them, and our free calculators, whether or not you work with us.</p>
            <ul className="tool-links">
              <li><Link href="/free-tools#paye">PAYE and take-home pay</Link></li>
              <li><Link href="/free-tools#vat">VAT calculator</Link></li>
              <li><Link href="/free-tools#esg-check">ESG readiness check</Link></li>
            </ul>
          </div>
          <div className="deadlines-wrap"><Deadlines initial={upcomingDeadlines()} limit={3} compact /></div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Who we work with" text="Kenyan organisations of every size, each with its own rules and reporting." link={{ href: "/industries", label: "All industries" }} />
          <ul className="itiles">
            {industries.map((ind) => (
              <li key={ind.title}>
                <Link href={`/industries/${ind.slug}`}>
                  <Photo photo={industryPhoto[ind.title]} className="itiles__img" sizes="(max-width: 560px) 50vw, 25vw" />
                  <span>{ind.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
