import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { PhotoFrame } from '../components/PhotoFrame';
import { listingPhotos, business } from '../data/business';

export function PhotosPage() {
  return (
    <>
      <PageIntro
        eyebrow="PHOTOS FROM THE LISTING"
        title="A look from the listing."
        description="This small gallery uses the photo previews surfaced by the supplied Google Maps listing. Image URLs remain served by Google Maps; each source link returns to the listing."
        index="03"
        plain
      />

      <section className="photo-gallery-section page-container section-pad" id="page-content" aria-label="Google Maps listing photo previews">
        <div className="photo-gallery-heading">
          <p className="eyebrow"><span className="eyebrow-dot" />LISTING PHOTO PREVIEWS</p>
          <a className="text-link" href={business.mapsListing} target="_blank" rel="noreferrer noopener">Browse the Google Maps listing <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="photo-gallery-grid">
          {listingPhotos.map((photo, index) => (
            <PhotoFrame
              key={photo.id}
              photo={photo}
              className={`gallery-photo gallery-photo--${index + 1}`}
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              sizes={index === 0 ? '(max-width: 700px) 100vw, 70vw' : '(max-width: 700px) 50vw, 35vw'}
            />
          ))}
        </div>
        <p className="gallery-legal-note">Photo content and ownership remain with the respective listing contributors. These previews are included for source transparency, not as a claim of ownership or official endorsement.</p>
      </section>
    </>
  );
}
