import type { LucideIcon } from 'lucide-react';
import {
  Smartphone, Laptop, Plug, Tv, Shirt, ShoppingBag, Watch, Sparkles,
  Home, Baby, ShoppingCart, Dumbbell, Car, BookOpen,
} from 'lucide-react';

/**
 * GoSellr category taxonomy.
 *
 * Authoring format (`RawCategory`) is just names + nesting, so the tree is easy
 * to read and extend. `getCategoryTree()` enriches it with stable `id`/`slug`
 * (derived from the name path) and is the SINGLE place the UI reads from.
 *
 * Backend-ready: when categories move server-side, replace the body of
 * `getCategoryTree()` with an API call that returns the same `Category[]`
 * shape — the mega-menu and browse page need no changes.
 */
export interface Category {
  id: string;          // stable path id, e.g. "mobiles-and-tablets/mobile-accessories/phone-cases"
  name: string;        // display name
  slug: string;        // same as id (kept separate for future routing flexibility)
  icon?: LucideIcon;   // top level only
  children?: Category[];
}

interface RawCategory {
  name: string;
  icon?: LucideIcon;
  children?: RawCategory[];
}

/** compact node helper */
const c = (name: string, children?: RawCategory[]): RawCategory => ({ name, children });

const RAW: RawCategory[] = [
  {
    name: 'Mobiles & Tablets', icon: Smartphone, children: [
      c('Smartphones'),
      c('Feature Phones'),
      c('Tablets'),
      c('Mobile Accessories', [
        c('Cases & Covers'), c('Screen Protectors'), c('Chargers & Cables'),
        c('Power Banks'), c('Holders & Mounts'), c('Selfie Sticks'),
        c('Wall Chargers'), c('Car Chargers'),
      ]),
      c('Wearable Tech', [c('Smart Watches'), c('Fitness Bands'), c('Smart Glasses')]),
    ],
  },
  {
    name: 'Electronics & Computers', icon: Laptop, children: [
      c('Laptops'),
      c('Desktops', [c('All-in-One PCs'), c('Gaming PCs'), c('Mini PCs')]),
      c('Monitors'),
      c('Computer Components', [
        c('Processors'), c('Graphics Cards'), c('RAM'), c('Motherboards'),
        c('Storage Drives'), c('Power Supplies'),
      ]),
      c('Computer Accessories', [c('Keyboards'), c('Mice'), c('Webcams'), c('USB Hubs'), c('Cooling Pads')]),
      c('Networking', [c('Routers'), c('Range Extenders'), c('Network Cards')]),
      c('Printers & Scanners'),
      c('Storage & Memory', [c('SSDs'), c('Hard Drives'), c('USB Flash Drives'), c('Memory Cards')]),
    ],
  },
  {
    name: 'Home Appliances', icon: Plug, children: [
      c('Large Appliances', [
        c('Refrigerators'), c('Washing Machines'), c('Air Conditioners'),
        c('Microwave Ovens'), c('Dishwashers'),
      ]),
      c('Kitchen Appliances', [
        c('Blenders'), c('Air Fryers'), c('Electric Kettles'), c('Coffee Makers'),
        c('Toasters'), c('Juicers'), c('Rice Cookers'),
      ]),
      c('Home Comfort', [c('Fans'), c('Heaters'), c('Air Purifiers'), c('Water Dispensers'), c('Humidifiers')]),
      c('Generators, UPS & Solar'),
    ],
  },
  {
    name: 'TV, Audio & Cameras', icon: Tv, children: [
      c('Televisions'),
      c('Home Theater & Soundbars'),
      c('Projectors'),
      c('Headphones & Earbuds', [
        c('Bluetooth Headphones'), c('Wired Headphones'), c('Wireless Earbuds'), c('Gaming Headsets'),
      ]),
      c('Speakers', [c('Bluetooth Speakers'), c('Portable Speakers'), c('Smart Speakers')]),
      c('Microphones'),
      c('Cameras', [
        c('DSLR & Mirrorless'), c('Action Cameras'), c('Drones'), c('Lenses'),
        c('Tripods & Monopods'), c('Camera Accessories'),
      ]),
    ],
  },
  {
    name: "Men's Fashion", icon: Shirt, children: [
      c('Clothing', [
        c('T-Shirts'), c('Shirts'), c('Trousers'), c('Jeans'), c('Shorts'),
        c('Jackets & Coats'), c('Suits & Blazers'), c('Activewear'),
      ]),
      c('Footwear', [c('Sneakers'), c('Formal Shoes'), c('Sandals & Slippers'), c('Boots')]),
      c('Accessories', [c('Belts'), c('Wallets'), c('Sunglasses'), c('Caps & Hats'), c('Ties')]),
      c('Innerwear & Loungewear'),
    ],
  },
  {
    name: "Women's Fashion", icon: ShoppingBag, children: [
      c('Clothing', [
        c('Dresses'), c('Tops'), c('Kurtis & Shalwar Kameez'), c('Abayas'),
        c('Trousers & Jeans'), c('Activewear'),
      ]),
      c('Footwear', [c('Heels'), c('Flats'), c('Sneakers'), c('Sandals')]),
      c('Bags', [c('Handbags'), c('Clutches'), c('Backpacks'), c('Tote Bags')]),
      c('Beauty Accessories', [c('Hair Accessories'), c('Sunglasses'), c('Scarves')]),
      c('Innerwear & Lingerie'),
    ],
  },
  {
    name: 'Watches, Bags & Jewellery', icon: Watch, children: [
      c('Watches', [c("Men's Watches"), c("Women's Watches"), c('Smart Watches')]),
      c('Bags & Luggage', [c('Backpacks'), c('Handbags'), c('Travel Luggage'), c('Laptop Bags')]),
      c('Jewellery', [c('Earrings'), c('Necklaces'), c('Rings'), c('Bracelets'), c('Jewellery Sets')]),
      c('Eyewear', [c('Sunglasses'), c('Eyeglasses')]),
    ],
  },
  {
    name: 'Health & Beauty', icon: Sparkles, children: [
      c('Skincare', [c('Moisturizers'), c('Cleansers'), c('Sunscreen'), c('Serums'), c('Face Masks')]),
      c('Makeup', [c('Face'), c('Eyes'), c('Lips'), c('Nails')]),
      c('Haircare', [c('Shampoo & Conditioner'), c('Hair Styling'), c('Hair Oil'), c('Hair Color')]),
      c('Fragrances', [c("Men's Perfume"), c("Women's Perfume"), c('Body Sprays')]),
      c('Personal Care', [c('Oral Care'), c('Bath & Body'), c('Shaving & Grooming'), c('Feminine Care')]),
      c('Health & Wellness', [c('Supplements'), c('Medical Supplies'), c('Sexual Wellness')]),
    ],
  },
  {
    name: 'Home & Living', icon: Home, children: [
      c('Furniture', [c('Sofas'), c('Beds'), c('Tables'), c('Chairs'), c('Wardrobes'), c('Office Furniture')]),
      c('Kitchen & Dining', [c('Cookware'), c('Tableware'), c('Kitchen Storage'), c('Utensils'), c('Bakeware')]),
      c('Bedding', [c('Bedsheets'), c('Pillows'), c('Blankets & Quilts'), c('Mattresses')]),
      c('Home Decor', [c('Wall Art'), c('Lighting'), c('Rugs & Carpets'), c('Curtains'), c('Clocks'), c('Artificial Plants')]),
      c('Tools & Home Improvement', [c('Hand Tools'), c('Power Tools'), c('Hardware'), c('Paint & Supplies'), c('Electrical')]),
      c('Bath', [c('Towels'), c('Bath Accessories'), c('Bathroom Storage')]),
    ],
  },
  {
    name: 'Mother, Baby & Toys', icon: Baby, children: [
      c('Baby Gear', [c('Strollers'), c('Car Seats'), c('Carriers'), c('High Chairs'), c('Walkers')]),
      c('Diapering', [c('Diapers'), c('Wipes'), c('Changing Mats')]),
      c('Feeding', [c('Bottles'), c('Breast Pumps'), c('Baby Food'), c('Sterilizers')]),
      c('Baby Clothing', [c('Newborn'), c('Infant'), c('Toddler')]),
      c('Toys', [c('Educational Toys'), c('Action Figures'), c('Soft Toys'), c('Building Blocks'), c('Outdoor Toys')]),
    ],
  },
  {
    name: 'Groceries & Pets', icon: ShoppingCart, children: [
      c('Food Cupboard', [c('Rice & Grains'), c('Oil & Ghee'), c('Spices & Masala'), c('Canned & Packaged'), c('Sauces & Condiments')]),
      c('Beverages', [c('Tea & Coffee'), c('Soft Drinks'), c('Juices'), c('Water')]),
      c('Snacks', [c('Chips & Crisps'), c('Biscuits & Cookies'), c('Chocolates'), c('Nuts & Dry Fruits')]),
      c('Household', [c('Cleaning Supplies'), c('Laundry'), c('Tissue & Paper'), c('Air Fresheners')]),
      c('Pet Supplies', [c('Pet Food'), c('Pet Accessories'), c('Pet Grooming')]),
    ],
  },
  {
    name: 'Sports & Outdoor', icon: Dumbbell, children: [
      c('Exercise & Fitness', [c('Gym Equipment'), c('Dumbbells & Weights'), c('Yoga & Pilates'), c('Treadmills & Cardio')]),
      c('Sportswear', [c("Men's Sportswear"), c("Women's Sportswear"), c('Sports Shoes')]),
      c('Outdoor & Camping', [c('Tents'), c('Sleeping Bags'), c('Hiking Backpacks'), c('Camping Tools')]),
      c('Team Sports', [c('Cricket'), c('Football'), c('Badminton'), c('Basketball')]),
      c('Cycling', [c('Bicycles'), c('Cycling Accessories')]),
    ],
  },
  {
    name: 'Automotive & Motorbike', icon: Car, children: [
      c('Car Accessories', [c('Interior Accessories'), c('Exterior Accessories'), c('Car Electronics'), c('Car Care')]),
      c('Motorbike', [c('Helmets'), c('Riding Gear'), c('Bike Parts'), c('Bike Accessories')]),
      c('Oils & Fluids', [c('Engine Oil'), c('Lubricants'), c('Coolants')]),
      c('Tools & Equipment', [c('Tool Kits'), c('Tyre Care'), c('Battery & Chargers')]),
    ],
  },
  {
    name: 'Books, Stationery & Hobbies', icon: BookOpen, children: [
      c('Books', [c('Fiction'), c('Non-Fiction'), c('Academic & Textbooks'), c("Children's Books"), c('Religious')]),
      c('Stationery', [c('Notebooks & Diaries'), c('Pens & Pencils'), c('Art & Craft Supplies')]),
      c('Office Supplies', [c('Files & Folders'), c('Calculators'), c('Desk Accessories')]),
      c('Musical Instruments', [c('Guitars'), c('Keyboards'), c('Drums')]),
      c('Hobbies & Collectibles'),
    ],
  },
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function enrich(nodes: RawCategory[], parentSlug = ''): Category[] {
  return nodes.map((n) => {
    const slug = parentSlug ? `${parentSlug}/${slugify(n.name)}` : slugify(n.name);
    return {
      id: slug,
      name: n.name,
      slug,
      icon: n.icon,
      children: n.children ? enrich(n.children, slug) : undefined,
    };
  });
}

const CATEGORY_TREE: Category[] = enrich(RAW);

/** Single source the UI reads from. Swap the body for an API call later. */
export function getCategoryTree(): Category[] {
  return CATEGORY_TREE;
}

/** Browse URL for a category (uses the existing `category` query param). */
export function categoryHref(category: Category): string {
  return `/browse?category=${encodeURIComponent(category.name)}`;
}
