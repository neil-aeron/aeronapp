import { XMLParser } from 'fast-xml-parser';

export function parseNews(xml: string, source: string) {
  const parsed = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' }).parse(xml);
  const raw = parsed?.rss?.channel?.item ?? [];
  const items = Array.isArray(raw) ? raw : [raw];
  const text = (value: unknown) => String(value ?? '').replace(/<[^>]*>/g, '').trim();
  const safeUrl = (value: unknown) => {
    try { const url = new URL(String(value)); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; }
  };
  return items.slice(0, 24).map((item) => {
    const date = Date.parse(String(item.pubDate ?? ''));
    const media = item['media:content'] ?? item['media:thumbnail'];
    const image = Array.isArray(media) ? media[0] : media;
    const descriptionImage = String(item.description ?? '').match(/<img[^>]+src=["'](https:[^"']+)/i)?.[1];
    return { title: text(item.title), url: safeUrl(item.link), published: Number.isFinite(date) ? new Date(date).toISOString() : '', source,
      image: safeUrl(image?.['@_url'] ?? item.enclosure?.['@_url'] ?? descriptionImage) };
  }).filter((item) => item.title && item.url && item.published);
}