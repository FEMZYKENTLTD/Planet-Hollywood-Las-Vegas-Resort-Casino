import { useState } from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { business, type listingPhotos } from '../data/business';

type Photo = (typeof listingPhotos)[number];

type PhotoFrameProps = {
  photo: Photo;
  className?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
};

export function PhotoFrame({ photo, className = '', loading = 'lazy', priority = false }: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`photo-frame ${className}`}>
      {!failed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={loading}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="photo-fallback" role="img" aria-label={photo.alt}>
          <ImageIcon aria-hidden="true" />
          <span>Photo preview unavailable</span>
        </div>
      )}
      <figcaption className="photo-credit">
        <span>Photo · Google Maps listing</span>
        <a href={business.mapsListing} target="_blank" rel="noreferrer noopener" aria-label="Open the Google Maps listing that supplied this photo">
          Source <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
