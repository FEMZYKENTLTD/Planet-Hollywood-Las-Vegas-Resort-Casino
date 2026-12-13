import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PhotoFrame } from './PhotoFrame';
import { listingPhotos } from '../data/business';

describe('PhotoFrame', () => {
  it('keeps responsive high-resolution URLs and verified original fallbacks for every listing photo', () => {
    expect(listingPhotos).toHaveLength(4);
    for (const photo of listingPhotos) {
      expect(new URL(photo.src).hostname).toBe('lh3.googleusercontent.com');
      expect(photo.srcSet).toContain('1440w');
      expect(new URL(photo.fallbackSrc).hostname).toBe('lh3.googleusercontent.com');
    }
  });

  it('credits the Maps source and offers a graceful fallback when the image fails', () => {
    render(<PhotoFrame photo={listingPhotos[0]} />);
    const image = screen.getByRole('img', { name: /google maps/i });
    expect(image).toHaveAttribute('src', listingPhotos[0].src);
    expect(image).toHaveAttribute('srcset', listingPhotos[0].srcSet);
    expect(screen.getByRole('link', { name: /open the google maps listing that supplied this photo/i })).toHaveAttribute('href', 'https://maps.app.goo.gl/9HFfdGG4ahaVFjTg6');

    fireEvent.error(image);
    const originalImage = screen.getByRole('img', { name: /google maps/i });
    expect(originalImage).toHaveAttribute('src', listingPhotos[0].fallbackSrc);

    fireEvent.error(originalImage);
    expect(screen.getByText('Photo hosted by Google Maps')).toBeInTheDocument();
  });
});
