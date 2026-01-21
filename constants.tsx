
import { Proxy, EngineStats } from './types';

export const INITIAL_PROXIES: string[] = [];

export const SITEMAP_TEMPLATES = [
  "https://rapidapi.com/cdn/images?url={url}",
  "https://www.google.com/search?q=site:{url}",
  "https://www.bing.com/search?q=url:{url}",
  "https://web.archive.org/save/{url}",
  "https://validator.w3.org/nu/?doc={url}"
];

export const INITIAL_ENGINES: EngineStats[] = [
  { name: 'GSA Search Engine Ranker', status: 'idle', verified: 0, submitted: 0, captchaSolved: 0, indexRate: 0 },
  { name: 'GSA Captcha Breaker', status: 'idle', verified: 0, submitted: 0, captchaSolved: 0, indexRate: 0 },
  { name: 'GSA SEO Indexer', status: 'idle', verified: 0, submitted: 0, captchaSolved: 0, indexRate: 0 }
];
