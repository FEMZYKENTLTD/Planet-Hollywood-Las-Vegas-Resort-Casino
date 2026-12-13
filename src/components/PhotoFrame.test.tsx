import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PhotoFrame } from './PhotoFrame';
import { listingPhotos } from '../data/business';

describe('PhotoFrame', () => {
  it('credits the Maps source and offers a graceful fallback when the image fails', () => {
    render(<PhotoFrame photo={listingPhotos[0]} />);
    const image = screen.getByRole('img', { name: /google maps/i });
    expect(image).toHaveAttribute('src', listingPhotos[0].src);
    expect(screen.getByRole('link', { name: /open the google maps listing that supplied this photo/i })).toHaveAttribute('href', 'https://maps.app.goo.gl/9HFfdGG4ahaVFjTg6');

    fireEvent.error(image);
    expect(screen.getByText('Photo preview unavailable')).toBeInTheDocument();
  });
});
