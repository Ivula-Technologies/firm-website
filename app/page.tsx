import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Cta } from "@/components/ui";
import { HeroPay } from "@/components/home/HeroPay";
import { DeadlineStrip } from "@/components/home/DeadlineStrip";
import { groups, industries, services } from "@/lib/content";
import { upcomingDeadlines } from "@/lib/deadlines";
import { site } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/media";

export default function Home() {
  return (
    <>
      <section className="bhero">
        <div className="container bhero__grid">
          <div className="bhero__copy">
            <p className="bbadge"><span className="bbadge__dot" aria-hidden="true" /> Replying within one working day</p>
            <h1 className="bhero__title">Accounting, tax and ESG that keep you ahead of KRA.</h1>
            <p className="bhero__text">
              {site.brand} is a Nairobi advisory firm for Kenyan businesses that want to grow, and to do it right. Books, payroll, tax,
              compliance and ESG reporting, handled by one team.
            </p>
            <div className="bhero__actions">
              <Link href="/request-a-proposal" className="btn btn--gold btn--lg">Request a proposal</Link>
              <Link href="/free-tools#paye" className="btn btn--dark btn--lg">Try the PAYE calculator</Link>
            </div>
          </div>
          <HeroPay />
        </div>
      </section>

      <DeadlineStrip initial={upcomingDeadlines()} place={site.address[0].replace(/, Kenya$/, "")} />

      <section className="section">
        <div className="container">
          <div className="bhead">
            <h2 className="bhead__title">Six services. One team that knows your file.</h2>
            <p className="bhead__text">Your money, your obligations and your impact. Pick one service or hand us the lot.</p>
          </div>
          <ul className="bservices">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="bservice">
                  <span className="bservice__group">{groups[s.group].label}</span>
                  <strong className="bservice__title">{s.title}</strong>
                  <span className="bservice__text">{s.promise}</span>
                  <span className="bservice__go">Learn more <Icon name="arrow-right" size={16} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bsectors-wrap">
        <div className="container bsectors">
          <Photo photo={photos.meetingRoom} className="bsectors__img" sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="bsectors__card">
            <h2>Built for Kenyan organisations of every size.</h2>
            <ul className="bsectors__pills">
              {industries.map((ind) => (
                <li key={ind.slug}><Link href={`/industries/${ind.slug}`}>{ind.title}</Link></li>
              ))}
            </ul>
            <Link href="/industries" className="bsectors__more">See how we work with your sector <Icon name="arrow-right" size={16} /></Link>
          </div>
        </div>
      </section>

      <Cta title="Get a proposal shaped around your business." text="Tell us about the business. We reply within one working day." />
    </>
  );
}
