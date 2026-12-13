import { useState } from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { business, type listingPhotos } from '../data/business';

type Photo = (typeof listingPhotos)[number];

type PhotoFrameProps = {
  photo: Photo;
  className?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
  sizes?: string;
};

type ImageState = 'responsive' | 'original' | 'failed';

export function PhotoFrame({
  photo,
  className = '',
  loading = 'lazy',
  priority = false,
  sizes = '(max-width: 700px) 100vw, 50vw',
}: PhotoFrameProps) {
  const [imageState, setImageState] = useState<ImageState>('responsive');
  const [loaded, setLoaded] = useState(false);
  const imageSrc = imageState === 'responsive' ? photo.src : photo.fallbackSrc;

  const handleImageError = () => {
    setLoaded(false);
    if (imageState === 'responsive' && photo.fallbackSrc) {
      setImageState('original');
      return;
    }
    setImageState('failed');
  };

  return (
    <figure className={`photo-frame ${className}`}>
      {imageState !== 'failed' ? (
        <img
          key={`${photo.id}-${imageState}`}
          src={imageSrc}
          srcSet={imageState === 'responsive' ? photo.srcSet : undefined}
          sizes={sizes}
          alt={photo.alt}
          className={loaded ? 'is-loaded' : ''}
          loading={priority ? 'eager' : loading}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={handleImageError}
        />
      ) : (
        <div className="photo-fallback" role="img" aria-label={photo.alt}>
          <span className="photo-fallback-mark"><ImageIcon aria-hidden="true" /></span>
          <strong>Photo hosted by Google Maps</strong>
          <span>Open the listing below to view it</span>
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
