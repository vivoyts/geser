
export interface Proxy {
  id: string;
  url: string;
  type: 'HTTP' | 'SOCKS4' | 'SOCKS5';
  status: 'active' | 'dead' | 'checking';
  latency?: number;
}

export interface EngineStats {
  name: string;
  status: 'running' | 'idle' | 'stopped';
  verified: number;
  submitted: number;
  captchaSolved: number;
  indexRate: number;
}

export interface BacklinkCampaign {
  id: string;
  name: string;
  targetUrls: string[];
  keywords: string[];
  type: 'Profile' | 'Niche' | 'Social' | 'Indexer';
  status: 'active' | 'completed' | 'paused';
  progress: number;
  // Added optional fields for AI-optimized content
  aiBio?: string;
  aiComments?: string[];
}

export interface GSALicense {
  product: string;
  name: string;
  serial: string;
  isActivated: boolean;
}

export interface URLListFile {
  name: string;
  type: 'Identified' | 'Verified';
  count: number;
  urls: string[];
  uploadDate: string;
}

export type View = 'dashboard' | 'campaigns' | 'proxies' | 'sitemap' | 'tools' | 'files' | 'licenses';