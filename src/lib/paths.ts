export function pathFor(slug: string, baseUrl = import.meta.env.BASE_URL): string {
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  return cleanSlug ? `${base}${cleanSlug}/` : base;
}

export function pageSlugFromPath(pathname: string, baseUrl = import.meta.env.BASE_URL): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const relativePath = pathname.startsWith(normalizedBase)
    ? pathname.slice(normalizedBase.length)
    : pathname.replace(/^\/+/, '');

  return relativePath.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
}
