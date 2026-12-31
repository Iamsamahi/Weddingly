export interface SeoMetaOptions {
  title: string;
  description: string;
  ogImage?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function applyDocumentSeo(meta: SeoMetaOptions): void {
  document.title = meta.title;
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  if (meta.ogImage) {
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
  }
}
