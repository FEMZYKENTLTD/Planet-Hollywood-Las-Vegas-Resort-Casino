import { ArrowRight, ArrowUpRight, Clock3, MapPin, Phone, Sparkles } from 'lucide-react';
import { business, listingPhotos } from '../data/business';
import { pathFor } from '../lib/paths';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <PhotoFrame photo={listingPhotos[0]} className="home-hero-photo" loading="eager" priority sizes="100vw" />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-content page-container">
          <Reveal className="home-hero-copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />LAS VEGAS · {business.category.toUpperCase()}</p>
            <h1>The Strip,<br /><em>in a starring role.</em></h1>
            <p className="hero-description">A Strip-side stay at Planet Hollywood Las Vegas Resort &amp; Casino, with the essentials and arrival details in one place.</p>
            <div className="hero-actions">
              <a className="button button--light" href={pathFor('stay')}>Explore your stay <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="button button--outline-light" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">Official website <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </Reveal>
          <div className="hero-side-note" aria-label="Property address">
            <span>3667</span><i aria-hidden="true" /><small>LAS VEGAS BLVD S<br />LAS VEGAS, NEVADA</small>
          </div>
        </div>
        <div className="hero-bottom page-container">
          <div className="hero-bottom-label"><span className="hero-bottom-number">01</span><span>THE ADDRESS</span></div>
          <a href={business.mapsDirections} target="_blank" rel="noreferrer noopener">Open in Google Maps <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="at-a-glance page-container" aria-label="Guest information at a glance">
        <div className="glance-intro"><span className="eyebrow">AT A GLANCE</span><p>Good to know<br />before you go.</p></div>
        <div className="glance-item"><Clock3 size={18} aria-hidden="true" /><span>Check-in</span><strong>{business.checkIn}</strong></div>
        <div className="glance-item"><Clock3 size={18} aria-hidden="true" /><span>Check-out</span><strong>{business.checkOut}</strong></div>
        <a className="glance-item glance-item--contact" href={business.phoneHref}><Phone size={18} aria-hidden="true" /><span>Call the hotel</span><strong>{business.phoneDisplay}</strong></a>
      </section>

      <section className="story-section section-pad page-container">
        <Reveal className="story-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A STRIP-SIDE ADDRESS</p>
          <h2>Vegas, close<br />to the <em>landmarks.</em></h2>
          <p>{business.description}</p>
          <a className="text-link" href={pathFor('visit')}>See location &amp; contact <ArrowRight size={17} aria-hidden="true" /></a>
        </Reveal>
        <div className="story-photos">
          <PhotoFrame photo={listingPhotos[1]} className="story-photo story-photo--large" />
          <PhotoFrame photo={listingPhotos[2]} className="story-photo story-photo--small" />
          <div className="story-caption"><Sparkles size={15} aria-hidden="true" /><span>Photo previews from the Google Maps listing</span></div>
        </div>
      </section>

      <section className="essentials-section">
        <div className="essentials-inner page-container">
          <Reveal className="essentials-heading">
            <div><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />MAKE IT YOURS</p><h2>Stay details,<br /><em>without the guesswork.</em></h2></div>
            <p>The listing provides guest arrival times and a concise set of hotel details. For live options, continue to the business website linked by Google Maps.</p>
          </Reveal>
          <div className="essentials-cards">
            <a className="essential-card" href={pathFor('stay')}>
              <span className="essential-index">01 / ARRIVAL</span><Clock3 size={22} aria-hidden="true" /><h3>Know the timing.</h3><p>Check-in at {business.checkIn}. Check-out at {business.checkOut}.</p><span className="essential-link">Stay &amp; arrival <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
            <a className="essential-card" href={pathFor('resort')}>
              <span className="essential-index">02 / THE RESORT</span><Sparkles size={22} aria-hidden="true" /><h3>See what’s listed.</h3><p>Outdoor pool, spa, fitness center, dining and more amenities in the Maps listing.</p><span className="essential-link">Explore amenities <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
            <a className="essential-card" href={pathFor('visit')}>
              <span className="essential-index">03 / FIND US</span><MapPin size={22} aria-hidden="true" /><h3>Find the address.</h3><p>{business.address}</p><span className="essential-link">Location &amp; contact <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
          </div>
        </div>
      </section>

      <section className="amenity-teaser section-pad page-container">
        <div className="amenity-teaser-photo-wrap"><PhotoFrame photo={listingPhotos[3]} className="amenity-teaser-photo" /></div>
        <div className="amenity-teaser-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A FEW LISTED AMENITIES</p>
          <h2>A little room<br />to <em>reset.</em></h2>
          <p>Google Maps lists an outdoor pool, hot tub, spa and fitness center among the resort’s amenities. Current availability and terms should be confirmed with the property.</p>
          <a className="text-link" href={pathFor('resort')}>See all listed amenities <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="source-note-band">
        <div className="page-container source-note-inner">
          <span className="source-seal" aria-hidden="true">PH</span>
          <p><strong>A proposed visitor guide, not an official hotel site.</strong><br />Business details are based on the supplied Google Maps listing, checked {business.sourceChecked}.</p>
          <a href={business.mapsListing} target="_blank" rel="noreferrer noopener">View the source <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
