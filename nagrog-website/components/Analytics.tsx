import { ANALYTICS } from '@/lib/site-config';

// Hanya dirender jika websiteId diisi di lib/site-config.ts.
export default function Analytics() {
  if (!ANALYTICS.umamiWebsiteId) return null;
  return (
    <script
      defer
      src={ANALYTICS.umamiScriptUrl}
      data-website-id={ANALYTICS.umamiWebsiteId}
    />
  );
}
