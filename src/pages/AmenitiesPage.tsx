import {
  Accessibility, Baby, Bath, Bell, Briefcase, BusFront, CarFront, CigaretteOff,
  CircleHelp, Coffee, CookingPot, Dumbbell, PawPrint, Sparkles, Utensils, Waves, Wind, Wifi,
  GlassWater,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { amenities, business } from '../data/business';
import { pathFor } from '../lib/paths';

const amenityIcons: Record<string, LucideIcon> = {
  pool: Waves,
  'hot-tub': Bath,
  spa: Sparkles,
  fitness: Dumbbell,
  restaurant: Utensils,
  bar: GlassWater,
  'room-service': Bell,
  breakfast: Coffee,
  laundry: Wind,
  business: Briefcase,
  shuttle: BusFront,
  wifi: Wifi,
  parking: CarFront,
  accessible: Accessibility,
  air: Wind,
  pet: PawPrint,
  kids: Baby,
  kitchen: CookingPot,
  'smoke-free': CigaretteOff,
};

const groups = ['Wellness & leisure', 'Dining & service', 'Room & essentials'] as const;

export function AmenitiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="RESORT AMENITIES"
        title="The resort, at a glance."
        description="A considered, source-labeled overview of services and amenities surfaced in the Google Maps hotel listing. Items marked paid were identified that way by the listing."
        index="02"
        photoIndex={2}
      />

      <section className="amenities-content page-container section-pad" id="page-content">
        <Reveal className="amenities-intro-row">
          <div><p className="eyebrow"><span className="eyebrow-dot" />LISTED ON GOOGLE MAPS</p><h2>Useful to know.<br /><em>Easy to scan.</em></h2></div>
          <p>A listing is a snapshot, not a live service board. Check current availability, fees and details directly with the property before you travel.</p>
        </Reveal>

        <div className="amenity-groups">
          {groups.map((group, groupIndex) => (
            <section className="amenity-group" key={group} aria-labelledby={`amenity-group-${groupIndex}`}>
              <div className="amenity-group-heading"><span className="amenity-group-number">0{groupIndex + 1}</span><h3 id={`amenity-group-${groupIndex}`}>{group}</h3><span className="amenity-group-count">{amenities.filter((item) => item.group === group).length} listed</span></div>
              <div className="amenity-grid">
                {amenities.filter((item) => item.group === group).map((item) => {
                  const Icon = amenityIcons[item.icon] ?? CircleHelp;
                  return (
                    <article className="amenity-card" key={item.label}>
                      <span className="amenity-icon"><Icon size={20} aria-hidden="true" /></span>
                      <span className="amenity-label">{item.label}</span>
                      {item.paid ? <span className="paid-tag">Paid</span> : null}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="amenities-footnote"><span className="footnote-mark">i</span><p><strong>Source note.</strong> These names reflect the hotel-details labels on the supplied Google Maps listing. The site does not guarantee that a service is available for every guest or at every time. The listing marked Wi-Fi, breakfast and parking as paid.</p></div>
      </section>

      <section className="amenities-cta">
        <div className="page-container amenities-cta-inner">
          <div><p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />DETAILS THAT MOVE</p><h2>Check current options<br /><em>before you go.</em></h2></div>
          <a className="button button--light" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">Continue to official site <span aria-hidden="true">↗</span></a>
          <a className="amenities-cta-secondary" href={pathFor('visit')}>Location &amp; contact <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  );
}
