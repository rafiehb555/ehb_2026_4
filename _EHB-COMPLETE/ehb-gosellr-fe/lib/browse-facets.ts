/**
 * Browse filter facets — DUMMY data for the frontend build.
 *
 * This is a data-driven config: the sidebar renders entirely from it, so when
 * the backend is ready we replace the body of `getBrowseFacets()` with an API
 * call returning the same `Facet[]` shape (real values + counts) — no UI change.
 *
 * Facets here are visual/selectable and sync to the URL, but do NOT filter real
 * products yet (products don't carry brand/color/etc.). That comes with the
 * backend phase.
 */
export type FacetType = 'checkbox' | 'rating' | 'color';

export interface FacetOption {
  label: string;
  value: string;
  count?: number;
  color?: string; // hex, for `color` facets
}

export interface Facet {
  key: string;            // URL param + state key
  title: string;
  type: FacetType;
  options: FacetOption[];
  searchable?: boolean;   // show a search box (e.g. Brand)
  collapsedCount?: number; // show this many, then "View more"
  single?: boolean;       // single-select (e.g. Rating, Discount)
  defaultOpen?: boolean;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const opt = (label: string, count?: number, color?: string): FacetOption => ({ label, value: slug(label), count, color });

const FACETS: Facet[] = [
  {
    key: 'brand', title: 'Brand', type: 'checkbox', searchable: true, collapsedCount: 8, defaultOpen: true,
    options: [
      opt('Samsung', 1240), opt('Apple', 980), opt('Xiaomi', 870), opt('OnePlus', 410),
      opt('Oppo', 760), opt('Vivo', 690), opt('Realme', 540), opt('Nokia', 220),
      opt('Infinix', 480), opt('Tecno', 390), opt('Motorola', 160), opt('Google', 140),
      opt('Huawei', 300), opt('Sony', 180), opt('LG', 120), opt('Lenovo', 210),
      opt('Asus', 150), opt('Dell', 130), opt('HP', 175), opt('Acer', 110),
    ],
  },
  {
    key: 'rating', title: 'Rating', type: 'rating', single: true, defaultOpen: true,
    options: [
      { label: '4 & Up', value: '4', count: 2100 },
      { label: '3 & Up', value: '3', count: 3400 },
      { label: '2 & Up', value: '2', count: 3900 },
      { label: '1 & Up', value: '1', count: 4200 },
    ],
  },
  {
    key: 'color', title: 'Color Family', type: 'color',
    options: [
      opt('Black', 1500, '#111827'), opt('White', 1200, '#f3f4f6'), opt('Gray', 800, '#6b7280'),
      opt('Blue', 940, '#2563eb'), opt('Red', 610, '#dc2626'), opt('Green', 430, '#16a34a'),
      opt('Yellow', 220, '#eab308'), opt('Pink', 380, '#ec4899'), opt('Purple', 290, '#9333ea'),
      opt('Gold', 350, '#d4af37'), opt('Silver', 470, '#c0c0c0'), opt('Brown', 180, '#92400e'),
      opt('Orange', 160, '#f97316'),
    ],
  },
  {
    key: 'warranty_type', title: 'Warranty Type', type: 'checkbox',
    options: [
      opt('No Warranty', 900), opt('Brand Warranty', 1300), opt('Seller Warranty', 740),
      opt('Local Seller Warranty', 520), opt('International Warranty', 180),
    ],
  },
  {
    key: 'warranty', title: 'Warranty Period', type: 'checkbox',
    options: [
      opt('1 Month', 300), opt('3 Months', 260), opt('6 Months', 410),
      opt('1 Year', 980), opt('2 Years', 340), opt('Lifetime', 90),
    ],
  },
  {
    key: 'material', title: 'Material', type: 'checkbox', collapsedCount: 6,
    options: [
      opt('Plastic', 720), opt('Glass', 540), opt('Metal', 610), opt('Silicone', 480),
      opt('Leather', 290), opt('Cotton', 350), opt('Wood', 140), opt('Rubber', 200),
      opt('Ceramic', 110), opt('Fabric', 260),
    ],
  },
  {
    key: 'condition', title: 'Condition', type: 'checkbox',
    options: [opt('New', 3800), opt('Used', 620), opt('Refurbished', 240)],
  },
  {
    key: 'service', title: 'Service & Promotion', type: 'checkbox',
    options: [
      opt('Free Delivery', 2100), opt('Cash on Delivery', 3300), opt('Best Price Guaranteed', 540),
      opt('Official Store', 880), opt('Flash Sale', 320), opt('Installment', 210),
    ],
  },
  {
    key: 'shipped_from', title: 'Shipped From', type: 'checkbox',
    options: [
      opt('Punjab', 1800), opt('Sindh', 1200), opt('Khyber Pakhtunkhwa', 460),
      opt('Islamabad', 540), opt('Balochistan', 120), opt('International', 380),
    ],
  },
  {
    key: 'discount', title: 'Discount', type: 'checkbox', single: true,
    options: [
      { label: '10% off or more', value: '10', count: 2600 },
      { label: '25% off or more', value: '25', count: 1700 },
      { label: '50% off or more', value: '50', count: 720 },
      { label: '70% off or more', value: '70', count: 240 },
    ],
  },
];

/** Single source the sidebar reads from. Swap the body for an API call later. */
export function getBrowseFacets(): Facet[] {
  return FACETS;
}

/** Display label for a selected facet value (used by the chips). */
export function facetOptionLabel(key: string, value: string): string {
  const f = FACETS.find((x) => x.key === key);
  return f?.options.find((o) => o.value === value)?.label ?? value;
}

export function isSingleFacet(key: string): boolean {
  return !!FACETS.find((x) => x.key === key)?.single;
}

/** Read all facet selections from URL params into a record. */
export function readFacetSelections(get: (key: string) => string | null): Record<string, string[]> {
  const rec: Record<string, string[]> = {};
  for (const f of FACETS) {
    const v = get(f.key);
    if (v) rec[f.key] = v.split(',').filter(Boolean);
  }
  return rec;
}
