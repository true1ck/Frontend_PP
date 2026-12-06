const EU_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
]);

const AU_COUNTRIES = new Set(['AU', 'NZ']);
const AE_COUNTRIES = new Set(['AE', 'SA', 'QA', 'KW', 'BH', 'OM']);

function bucketFor(country) {
  const code = (country || '').toUpperCase();
  if (code === 'IN') return 'IN';
  if (code === 'US') return 'US';
  if (code === 'GB') return 'GB';
  if (code === 'CA') return 'CA';
  if (code === 'SG') return 'SG';
  if (code === 'JP') return 'JP';
  if (code === 'CH') return 'CH';
  if (AU_COUNTRIES.has(code)) return 'AU';
  if (AE_COUNTRIES.has(code)) return 'AE';
  if (EU_COUNTRIES.has(code)) return 'EU';
  return 'default'; // Rest of World (USD)
}

class PriceRewriter {
  constructor(bucket) {
    this.bucket = bucket;
  }
  element(el) {
    const raw = el.getAttribute('data-prices');
    if (!raw) return;
    try {
      const prices = JSON.parse(raw);
      el.setInnerContent(prices[this.bucket] ?? prices.default ?? prices.IN);
    } catch {
      // malformed attribute — leave the static fallback text untouched
    }
  }
}

export default {
  async fetch(request) {
    const country = request.headers.get('cf-ipcountry') || 'XX';
    const bucket = bucketFor(country);
    const response = await fetch(request);
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return response;
    return new HTMLRewriter()
      .on('[data-prices]', new PriceRewriter(bucket))
      .transform(response);
  },
};
