import { describe, expect, it } from 'vitest';
import { pageSlugFromPath, pathFor } from './paths';

describe('static path helpers', () => {
  it('creates normalized page links from local and project-site bases', () => {
    expect(pathFor('', '/')).toBe('/');
    expect(pathFor('/stay/', '/')).toBe('/stay/');
    expect(pathFor('visit', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('/Planet-Hollywood-Las-Vegas-Resort-Casino/visit/');
  });

  it('extracts the first route segment after a project base', () => {
    expect(pageSlugFromPath('/photos/', '/')).toBe('photos');
    expect(pageSlugFromPath('/Planet-Hollywood-Las-Vegas-Resort-Casino/visit/', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('visit');
    expect(pageSlugFromPath('/Planet-Hollywood-Las-Vegas-Resort-Casino/', '/Planet-Hollywood-Las-Vegas-Resort-Casino/')).toBe('');
  });
});
