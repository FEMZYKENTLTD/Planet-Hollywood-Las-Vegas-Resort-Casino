import type { ReactNode } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { listingPhotos } from '../data/business';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  index: string;
  photoIndex?: number;
  children?: ReactNode;
  plain?: boolean;
};

export function PageIntro({ eyebrow, title, description, index, photoIndex, children, plain = false }: PageIntroProps) {
  return (
    <section className={`page-intro ${plain ? 'page-intro--plain' : ''}`}>
      <div className="page-intro-grid page-container">
        <Reveal className="page-intro-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro-description">{description}</p>
          {children}
          <a className="text-link page-intro-scroll" href="#page-content">
            <span>Explore this page</span><ArrowDownRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
        {typeof photoIndex === 'number' ? (
          <Reveal className="page-intro-visual" delay={0.08}>
            <PhotoFrame photo={listingPhotos[photoIndex]} className="page-intro-photo" priority />
            <span className="page-index" aria-hidden="true">{index}</span>
          </Reveal>
        ) : (
          <div className="page-intro-index" aria-hidden="true"><span>{index}</span><i /></div>
        )}
      </div>
    </section>
  );
}
