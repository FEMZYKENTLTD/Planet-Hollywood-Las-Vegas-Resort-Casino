import { ArrowRight, ArrowUpRight, Clock3, ExternalLink, Info, Phone } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { business, amenities } from '../data/business';
import { pathFor } from '../lib/paths';

export function StayPage() {
  const roomEssentials = amenities.filter((item) => item.group === 'Room & essentials');

  return (
    <>
      <PageIntro
        eyebrow="STAY & ARRIVAL"
        title="A clear start to your stay."
        description="The Google Maps listing identifies a 4-star hotel and gives guest arrival times. This guide keeps the details it can verify—and sends live booking questions to the linked official site."
        index="01"
        photoIndex={0}
      >
        <a className="button button--dark page-intro-cta" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">Check the official site <ArrowUpRight size={16} aria-hidden="true" /></a>
      </PageIntro>

      <section className="stay-main page-container section-pad" id="page-content">
        <Reveal className="section-heading section-heading--split">
          <div><p className="eyebrow"><span className="eyebrow-dot" />ARRIVAL, AT A GLANCE</p><h2>Check in.<br /><em>Settle in.</em></h2></div>
          <p>These are the guest times shown on the listing. General daily operating hours were not available in the Maps view used for this concept.</p>
        </Reveal>
        <div className="arrival-grid">
          <article className="arrival-card arrival-card--dark">
            <span className="arrival-card-label">GUEST ARRIVAL</span><Clock3 size={22} aria-hidden="true" />
            <p className="arrival-time">{business.checkIn}</p>
            <h3>Check-in</h3>
            <span className="arrival-card-foot">Time shown on the Google Maps listing</span>
          </article>
          <article className="arrival-card">
            <span className="arrival-card-label">GUEST DEPARTURE</span><Clock3 size={22} aria-hidden="true" />
            <p className="arrival-time">{business.checkOut}</p>
            <h3>Check-out</h3>
            <span className="arrival-card-foot">Time shown on the Google Maps listing</span>
          </article>
        </div>

        <div className="stay-detail-grid">
          <article className="detail-panel">
            <p className="eyebrow"><span className="eyebrow-dot" />WHAT THE LISTING CONFIRMS</p>
            <h3>Stay essentials</h3>
            <ul className="simple-fact-list">
              {roomEssentials.map((item) => <li key={item.label}><span className="fact-check" aria-hidden="true">✓</span>{item.label}{item.paid ? <small>Paid, as listed</small> : null}</li>)}
            </ul>
          </article>
          <aside className="honest-note">
            <div className="honest-note-icon"><Info size={19} aria-hidden="true" /></div>
            <div>
              <p className="eyebrow">A NOTE ON LIVE DETAILS</p>
              <h3>No made-up room inventory.</h3>
              <p>This static guide does not reproduce room types, live rates, availability, or booking terms. Continue to the linked official website for current options.</p>
              <a className="text-link" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">Visit the official website <ExternalLink size={15} aria-hidden="true" /></a>
            </div>
          </aside>
        </div>

        <section className="faq-section" aria-labelledby="stay-faq-title">
          <div className="faq-heading"><p className="eyebrow"><span className="eyebrow-dot" />QUICK ANSWERS</p><h2 id="stay-faq-title">Plan with <em>clarity.</em></h2></div>
          <div className="faq-list">
            <details>
              <summary>Can I reserve a room on this website?</summary>
              <p>No. This is a static website concept. Use the business website linked by Google Maps for current availability and any booking steps.</p>
            </details>
            <details>
              <summary>Are the check-in and check-out times verified?</summary>
              <p>Yes. The fetched Google Maps listing showed check-in at {business.checkIn} and check-out at {business.checkOut}. Confirm current details with the property.</p>
            </details>
            <details>
              <summary>Does this page list room prices?</summary>
              <p>No live prices or room inventory are reproduced here. Rates and availability can change; the official-site link is the handoff for current information.</p>
            </details>
          </div>
        </section>
      </section>

      <section className="next-step-strip">
        <div className="page-container next-step-inner">
          <div><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />NEED A HAND?</p><h2>Call the listing number.</h2></div>
          <a className="button button--light" href={business.phoneHref}><Phone size={17} aria-hidden="true" />{business.phoneDisplay}</a>
          <a className="next-step-link" href={pathFor('visit')}>Location &amp; contact <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
