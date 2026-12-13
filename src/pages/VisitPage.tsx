import { ArrowUpRight, Clock3, MapPin, Navigation, Phone, ExternalLink } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { business } from '../data/business';

export function VisitPage() {
  return (
    <>
      <PageIntro
        eyebrow="LOCATION & CONTACT"
        title="Find your way to the Strip."
        description="The listing places Planet Hollywood Las Vegas Resort & Casino at 3667 Las Vegas Boulevard South. Open the source listing or directions in Google Maps before you set out."
        index="04"
        photoIndex={1}
      />

      <section className="visit-content page-container section-pad" id="page-content">
        <div className="visit-main-grid">
          <Reveal className="visit-address-card">
            <div className="visit-card-top"><span className="visit-pin"><MapPin size={20} aria-hidden="true" /></span><span className="eyebrow">THE ADDRESS</span></div>
            <h2>{business.address}</h2>
            <p>Las Vegas, Nevada</p>
            <a className="button button--dark" href={business.mapsDirections} target="_blank" rel="noreferrer noopener">Open directions <Navigation size={16} aria-hidden="true" /></a>
            <a className="visit-listing-link" href={business.mapsListing} target="_blank" rel="noreferrer noopener">Open the Google Maps listing <ArrowUpRight size={15} aria-hidden="true" /></a>
          </Reveal>

          <div className="visit-details-stack">
            <article className="visit-detail-row">
              <span className="visit-detail-icon"><Phone size={18} aria-hidden="true" /></span>
              <div><p className="eyebrow">PHONE</p><a href={business.phoneHref}>{business.phoneDisplay}</a><small>Call the number shown on the Maps listing.</small></div>
              <a className="round-arrow" href={business.phoneHref} aria-label={`Call ${business.phoneDisplay}`}><ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
            <article className="visit-detail-row">
              <span className="visit-detail-icon"><Clock3 size={18} aria-hidden="true" /></span>
              <div><p className="eyebrow">GUEST TIMES</p><strong>Check-in {business.checkIn}</strong><strong>Check-out {business.checkOut}</strong><small>As shown in the Maps listing.</small></div>
            </article>
            <article className="visit-detail-row visit-detail-row--hours">
              <span className="visit-detail-icon"><Clock3 size={18} aria-hidden="true" /></span>
              <div><p className="eyebrow">GENERAL OPENING HOURS</p><strong>Not shown in the fetched listing</strong><small>No daily business-hours schedule was visible. Please call the listing number to confirm current details.</small></div>
            </article>
          </div>
        </div>

        <div className="visit-context">
          <div><p className="eyebrow"><span className="eyebrow-dot" />NEARBY, PER THE LISTING</p><h2>Las Vegas Boulevard<br /><em>at your doorstep.</em></h2></div>
          <p>{business.description}</p>
        </div>

        <Reveal className="official-handoff">
          <div className="official-handoff-mark"><ExternalLink size={18} aria-hidden="true" /></div>
          <div><p className="eyebrow">OFFICIAL WEBSITE LINKED BY GOOGLE MAPS</p><h3>For current stay details.</h3><p>Follow the website link shown on the property listing for current availability and any booking steps. This static guide does not collect or process reservations.</p></div>
          <a className="button button--dark" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">Continue to official site <ArrowUpRight size={16} aria-hidden="true" /></a>
        </Reveal>
      </section>
    </>
  );
}
