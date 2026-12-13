import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import pages from '../data/site-pages.json';
import { business } from '../data/business';
import { pathFor } from '../lib/paths';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-callout">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />Your next step</p>
          <h2>Make the details<br /><em>easy to find.</em></h2>
          <p>For current stay options, use the website linked from the Google Maps listing. This concept does not take bookings.</p>
          <a className="button button--light" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">
            Continue to official site <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-contact">
          <div className="footer-brand"><span className="brand-mark brand-mark--footer" aria-hidden="true"><b>P</b><i>H</i></span><span>PLANET HOLLYWOOD<br /><small>LAS VEGAS</small></span></div>
          <p className="footer-address">{business.address}</p>
          <a href={business.phoneHref}><Phone size={16} aria-hidden="true" />{business.phoneDisplay}</a>
          <a href={business.mapsDirections} target="_blank" rel="noreferrer noopener"><MapPin size={16} aria-hidden="true" />Open directions in Google Maps</a>
          <a href={business.mapsListing} target="_blank" rel="noreferrer noopener"><span>View verified listing</span><ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-container footer-bottom-inner">
          <div className="footer-links">
            {pages.map((page) => <a key={page.slug || 'overview'} href={pathFor(page.slug)}>{page.label}</a>)}
          </div>
          <p className="disclaimer">Proposed website concept by KERIFEM DIGITAL VENTURES. Not an official Planet Hollywood or Caesars website; no client relationship or endorsement is implied. Property details are sourced from Google Maps and may change.</p>
          <p className="footer-meta">Facts checked {business.sourceChecked} <span>·</span> <a href={business.mapsListing} target="_blank" rel="noreferrer noopener">Source: Google Maps listing <ArrowUpRight size={13} aria-hidden="true" /></a></p>
        </div>
      </div>
    </footer>
  );
}
