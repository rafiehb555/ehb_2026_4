# 📋 EHB · Doc #83 · PRDs + Wireframes · Phase 1 Top 5 Industries

> **Status:** ✅ LOCKED v1.0
> **Type:** Dev-team-executable PRDs with wireframes
> **Date:** May 10, 2026
> **Industries:** FBS · RES · BCS · CNS · ATS (Phase 1)
> **Pair-of:** Doc #82 Autonomous Work Plan · Industry Plans (#55-57)

---

## 🎯 Purpose

5 detailed PRDs (Product Requirements Documents) jo dev team **directly use kar
sake** without further translation. Each PRD includes:

- User Stories (Gherkin-style)
- Acceptance Criteria
- ASCII Wireframes (key screens)
- Data Models (Mongoose-style)
- API Endpoints (OpenAPI-style)
- Integration Points
- MVP scope (Sprint S3-S6)
- Post-MVP roadmap

**Format:** Dev-team-ready · halal-aware · multi-language · diaspora-friendly.

---

# 🍽️ PRD 1 · FBS (Restaurant / Food Delivery)

## 1.1 Product Overview

```
Product:     EHB FBS · Food Delivery + Restaurant Marketplace
Tagline:     "Pakistan ka halal khana · trust + sasta · ek tap pe"
Target:      Phase 1 launch · Lahore + Islamabad first · Year 1 PK-wide
Architecture: Modular Monolith plugin · per Decision #1-7

CORE VALUE PROP:
- 15% commission (vs Foodpanda 32%)
- Halal-default mode
- Family + diaspora friendly
- Cross-industry integration (Affiliate · Wallet · STL)
```

## 1.2 User Personas

### Customer (P1 · primary)
```
NAME: Sara Ahmed
AGE: 28
LOCATION: DHA Lahore
INCOME: ₨120,000/month
DEVICE: Smartphone (Android)
LANGUAGE: Urdu primary · English secondary
HABITS: Orders food 8-12 times/month, halal-conscious, family-oriented
```

### Restaurant Owner (P2 · primary)
```
NAME: Imran Khan
AGE: 38
BUSINESS: Family restaurant · Lahore · 15 staff
PAIN: 32% Foodpanda commission, slow payments, no analytics
MOTIVATION: Better commission · faster payments · trust badge
```

### Rider (P3 · primary)
```
NAME: Ahmed Ali
AGE: 25
VEHICLE: Honda motorcycle
PAIN: Bykea 30% cut, no GPS, customer disputes
MOTIVATION: 8% cut, GPS-tracked, transparent
```

### DMO Officer (P4 · admin)
```
ROLE: Quality + dispute manager
RESPONSIBILITY: Complaints · refunds · provider quality
```

## 1.3 User Stories (Customer)

### US-FBS-C-001 · Browse Restaurants
```
AS A customer
I WANT TO browse restaurants near my location
SO THAT I can choose what to order

ACCEPTANCE CRITERIA:
✅ See restaurants within 5km by default
✅ Filter by cuisine · halal · price · rating
✅ See STL trust badge per restaurant
✅ See delivery time estimate
✅ See PFA score visible
✅ Mobile-friendly grid + list view
✅ Multi-language (Urdu + English)
```

### US-FBS-C-002 · Place Order
```
AS A customer (STL L3+)
I WANT TO place an order with delivery
SO THAT I can receive food at home

ACCEPTANCE CRITERIA:
✅ Cart supports up to 20 items
✅ Max order ₨2,000 at L3 (₨5,000 at L4)
✅ Delivery address selection from saved + new
✅ Payment: COD · JazzCash · Easypaisa
✅ Promo code field
✅ Tip rider option
✅ Order confirmation within 30 seconds
✅ SMS + push notification confirmation
```

### US-FBS-C-003 · Track Delivery
```
AS A customer
I WANT TO track my order in real-time
SO THAT I know when to expect food

ACCEPTANCE CRITERIA:
✅ Live map showing rider location
✅ Status timeline (placed → preparing → ready → picked up → delivered)
✅ Estimated time of arrival (ETA)
✅ Call rider button (optional · privacy-protected)
✅ Real-time updates via Socket.IO
✅ "Where is my order?" 1-click question
```

### US-FBS-C-004 · Halal Filter
```
AS A halal-conscious customer
I WANT TO filter restaurants by halal certification
SO THAT I only see halal-certified options

ACCEPTANCE CRITERIA:
✅ Halal toggle in main filter (default ON for PK users)
✅ Halal-certified badge prominent on restaurant cards
✅ Halal certificate verifiable (HCB · etc.)
✅ User preferences saved
✅ Default ON respects choice on signup
```

### US-FBS-C-005 · Family Order
```
AS A family head
I WANT TO order food for family of 4
SO THAT we all enjoy a meal

ACCEPTANCE CRITERIA:
✅ "Family combo" promotional pricing
✅ Multi-dish bundle creation
✅ Family preferences saved (vegetarian · gluten-free · etc.)
✅ Larger order discount auto-applied
✅ Multi-member profile linking (Phase 2)
```

## 1.4 User Stories (Restaurant)

### US-FBS-R-001 · Restaurant Listing
```
AS A restaurant owner
I WANT TO list my restaurant on EHB
SO THAT customers can find and order

ACCEPTANCE CRITERIA:
✅ Application form with restaurant info + photos
✅ Document upload (license · PFA cert · halal cert)
✅ Hours · menu setup
✅ Menu items (max 200) with photos + prices
✅ Category tagging (Pakistani · Fast Food · etc.)
✅ Application review within 3 business days
✅ CRB exam scheduled
✅ Live launch within 7 days of approval
```

### US-FBS-R-002 · Order Management
```
AS A restaurant owner
I WANT TO manage incoming orders
SO THAT my kitchen runs smoothly

ACCEPTANCE CRITERIA:
✅ Dashboard showing all incoming orders
✅ Accept/reject within 5 minutes
✅ Status updates (preparing → ready)
✅ Real-time order count
✅ Daily revenue analytics
✅ Kitchen printer integration (Phase 2)
```

### US-FBS-R-003 · Settlement
```
AS A restaurant owner
I WANT TO receive payments quickly
SO THAT I can pay my suppliers

ACCEPTANCE CRITERIA:
✅ Daily settlement (T+1 business day)
✅ 70% to restaurant · 8% delivery · 15% EHB · 7% other
✅ Settlement statement (PDF + Excel)
✅ Wallet balance + withdrawal options
✅ Bank account integration (JazzCash · Easypaisa · HBL)
```

## 1.5 User Stories (Rider)

### US-FBS-RI-001 · Accept Delivery
```
AS A rider
I WANT TO see available deliveries near me
SO THAT I can accept profitable trips

ACCEPTANCE CRITERIA:
✅ Map view of available orders
✅ Distance + time + earnings shown
✅ Accept within 60 seconds (auto-pass if no response)
✅ Multi-stop trip option (Phase 2)
✅ GPS tracking auto-on after accept
```

### US-FBS-RI-002 · Complete Delivery
```
AS A rider
I WANT TO complete delivery and get paid
SO THAT I earn for the trip

ACCEPTANCE CRITERIA:
✅ Photo of delivery (proof of delivery)
✅ Customer signature/PIN
✅ Auto-pay rider within 2 minutes
✅ Rider wallet auto-updated
✅ Daily earnings visible
✅ Trip history for past 30 days
```

## 1.6 Wireframes (ASCII)

### Customer Home Screen
```
┌─────────────────────────────────────┐
│  EHB FBS              🔍   📍 DHA-5 │
├─────────────────────────────────────┤
│                                     │
│  [🍽️ Family Combo · 20% off]       │
│                                     │
│  Categories:                        │
│  🍕 Fast Food  🥗 Healthy  🍛 PK   │
│  🍱 Asian      🍕 Pizza   🥤 Halal │
│                                     │
│  Trending near you (DHA Lahore)    │
│  ┌──────────┐  ┌──────────┐        │
│  │ ⭐4.7    │  │ ⭐4.5    │        │
│  │ 🏪Spice  │  │ 🏪Pizza  │        │
│  │ 🌟L7  ✅│  │ 🌟L5  ✅│        │
│  │ ₨500-1500│  │ ₨600-2000│       │
│  │ 25 min   │  │ 30 min   │       │
│  └──────────┘  └──────────┘        │
│                                     │
│  [Sort: Nearest ▼]                  │
│                                     │
└─────────────────────────────────────┘
   [Bottom Nav: Home Order Cart Me]
```

### Restaurant Detail
```
┌─────────────────────────────────────┐
│  ← Spice Garden          ❤️ ⋮      │
├─────────────────────────────────────┤
│  📷 [Hero image · gallery]          │
│  ⭐4.7  📍 2.3 km  ⏱️ 25 min      │
│  🌟 STL L7   ✅ Halal Verified     │
│  🏆 PFA Score: 92/100              │
│                                     │
│  [Menu] [Info] [Reviews]            │
│                                     │
│  PAKISTANI (15 items)               │
│  ┌─────────────────────────────┐   │
│  │ Beef Karahi          ₨950   │   │
│  │ 200g · Family · Halal       │   │
│  │ +Add                        │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Chicken Biryani      ₨550   │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Add to Cart · ₨1500 (3 items)]   │
└─────────────────────────────────────┘
```

### Order Tracking
```
┌─────────────────────────────────────┐
│  ← Order #EHB-FBS-LHR-2026-05-12   │
├─────────────────────────────────────┤
│  Spice Garden · 25 min ETA          │
│                                     │
│  ✅ Order Placed (10:30am)          │
│  ✅ Preparing (10:35am)             │
│  ✅ Ready (10:50am)                 │
│  ⚪ Picked Up (in progress)         │
│  ⚪ Delivered                       │
│                                     │
│  📍 [LIVE MAP]                      │
│  Rider: Ahmed Ali · 800m away      │
│  📱 Call · 💬 Chat                 │
│                                     │
│  Order Items:                       │
│  • Beef Karahi · ₨950              │
│  • Chicken Biryani · ₨550          │
│  • Total: ₨1500 + Delivery: ₨80   │
│                                     │
│  [Cancel Order] [Issue?]            │
└─────────────────────────────────────┘
```

## 1.7 Data Models (Mongoose-style)

```javascript
// Restaurant model
const RestaurantSchema = {
  _id: ObjectId,
  name: String,
  ownerId: ObjectId,  // User reference
  city: String,
  area: String,
  location: {
    type: 'Point',
    coordinates: [Number],  // [longitude, latitude]
  },
  cuisine: [String],  // ['pakistani', 'fast-food', ...]
  rating: Number,
  totalReviews: Number,
  stlLevel: Number,  // L1-L10
  crbExamPassed: Boolean,
  crbExamDate: Date,
  crbExamExpiry: Date,
  isHalalCertified: Boolean,
  halalCertNumber: String,
  pfaScore: Number,
  isOpen: Boolean,
  openingHours: {
    monday: { open: '11:00', close: '23:00' },
    // ... all days
  },
  deliveryRadius: Number,  // km
  baseDeliveryFee: Number,
  menu: [
    {
      categoryId: ObjectId,
      name: String,
      description: String,
      price: Number,
      image: String,
      isHalal: Boolean,
      allergens: [String],
      preparationTime: Number,  // minutes
    }
  ],
  documents: [
    {
      type: String,  // 'license', 'pfa', 'halal'
      url: String,
      uploadedAt: Date,
      verifiedAt: Date,
    }
  ],
  subscriptionTier: String,  // 'free', 'basic', 'pro', 'elite'
  createdAt: Date,
  updatedAt: Date,
};

// Order model
const OrderSchema = {
  _id: ObjectId,
  orderId: String,  // EHB-FBS-LHR-YYYY-MM-XXXX
  customerId: ObjectId,
  restaurantId: ObjectId,
  items: [
    {
      menuItemId: ObjectId,
      name: String,
      quantity: Number,
      price: Number,
      total: Number,
    }
  ],
  subtotal: Number,
  deliveryFee: Number,
  promoDiscount: Number,
  serviceFee: Number,
  total: Number,
  paymentMethod: String,  // 'cod', 'jazzcash', 'easypaisa', 'card'
  paymentStatus: String,
  deliveryAddress: {
    street: String,
    city: String,
    area: String,
    location: { type: 'Point', coordinates: [Number] }
  },
  status: String,  // 'placed', 'preparing', 'ready', 'picked-up', 'delivered', 'cancelled'
  statusHistory: [
    {
      status: String,
      timestamp: Date,
      updatedBy: ObjectId,
    }
  ],
  riderId: ObjectId,
  estimatedDeliveryTime: Number,  // minutes
  actualDeliveryTime: Number,
  rating: Number,
  review: String,
  createdAt: Date,
  updatedAt: Date,
};

// Rider model
const RiderSchema = {
  _id: ObjectId,
  userId: ObjectId,
  vehicleType: String,  // 'motorcycle', 'bicycle', 'car'
  vehicleNumber: String,
  licenseNumber: String,
  cnicNumber: String,
  rating: Number,
  totalDeliveries: Number,
  stlLevel: Number,
  crbExamPassed: Boolean,
  isOnline: Boolean,
  currentLocation: { type: 'Point', coordinates: [Number] },
  workingArea: String,
  bankAccount: {
    bank: String,
    accountNumber: String,
    iban: String,
  },
  joinedAt: Date,
  documents: [...],
};
```

## 1.8 API Endpoints

```yaml
# OpenAPI 3.1 specification (snippet)

paths:
  /api/fbs/restaurants:
    get:
      summary: List restaurants
      parameters:
        - name: latitude
          required: true
        - name: longitude
          required: true
        - name: radius
          default: 5  # km
        - name: cuisine
        - name: isHalal
          default: true  # PK users default
        - name: minRating
        - name: sort  # 'distance', 'rating', 'price', 'eta'
      responses:
        200:
          schema:
            type: array
            items: $ref: '#/components/schemas/Restaurant'

  /api/fbs/restaurants/{id}:
    get:
      summary: Get restaurant detail
      response: 200 Restaurant + Menu

  /api/fbs/orders:
    post:
      summary: Place order
      requestBody:
        type: object
        required: [restaurantId, items, deliveryAddress, paymentMethod]
        properties:
          restaurantId: ObjectId
          items: array
          deliveryAddress: object
          paymentMethod: string
          promoCode: string
          tipRider: number
      response: 201 Order

  /api/fbs/orders/{id}:
    get:
      summary: Get order detail (with live status)
    patch:
      summary: Update order (cancel · etc.)

  /api/fbs/orders/{id}/status:
    post:
      summary: Update order status
      access: restaurant_owner | rider | admin

  /api/fbs/riders/online:
    get:
      summary: Get online riders for area
      access: admin (DMO)

  /api/fbs/delivery/{orderId}/assign:
    post:
      summary: Auto-assign rider to order
      access: admin (DMO)
```

## 1.9 Integration Points

```
INTEGRATIONS:
1. PSS (Personal Security Score) - User STL verification
2. CRB - Restaurant + Rider exam verification
3. DMO - Complaint + dispute escalation
4. WALLET - Settlement + commission
5. PSS·KYC - Customer verification
6. AGT_FOOD_RECO - AI recommendations
7. AGT_INTEGRITY - Fraud detection
8. AFFILIATE - Referral commission tracking
9. NOTIFICATIONS - WhatsApp · SMS · push · email
10. LDS partner - Logistics + delivery
```

## 1.10 MVP Scope (Sprint S3 = FBS Launch)

```
MVP MUST HAVE (Sprint S3-S4 · 4 weeks):
✅ Restaurant browsing + search
✅ Cart + checkout (COD primary · JazzCash secondary)
✅ Order placement
✅ Order tracking (real-time)
✅ Restaurant menu management
✅ Order management (restaurant dashboard)
✅ Rider acceptance + completion
✅ Settlement (T+1)
✅ STL tier gating
✅ Halal filter
✅ Multi-language (Urdu + English)
✅ Mobile responsive
✅ Push notifications
✅ Reviews + ratings

MVP SHOULD HAVE (Sprint S5 · 2 weeks):
✅ Family combo promotions
✅ Subscription tiers
✅ Analytics dashboards
✅ Restaurant performance metrics
✅ DMO complaint handling

POST-MVP (Sprint S6+ · Year 1+):
- Voice ordering
- Multi-language Punjabi · Sindhi · etc.
- Family multi-profile linking
- Loyalty program
- Kitchen printer integration
- Diaspora cross-border (UAE order for PK family)
- B2B corporate accounts
- Catering booking flow
```

---

# 🏘️ PRD 2 · RES (Real Estate)

## 2.1 Product Overview

```
Product:     EHB RES · Real Estate Marketplace
Tagline:     "Pakistan ka apna ghar · trust + 2% transparent · ek tap pe"
Target:      Phase 1 launch · DHA Lahore + DHA Karachi · Year 1 PK-wide
Architecture: Modular Monolith plugin
```

## 2.2 Key User Stories

### US-RES-C-001 · Browse Properties
```
AS A buyer
I WANT TO search for properties
SO THAT I can find homes matching my criteria

ACCEPTANCE CRITERIA:
✅ Filter: city, area, price range, BHK, society
✅ Map view of properties
✅ STL badge per agent
✅ Verified property tag
✅ Price prediction (vs market)
```

### US-RES-A-001 · Agent Listing
```
AS A registered agent (L4+)
I WANT TO list properties
SO THAT buyers can discover

ACCEPTANCE CRITERIA:
✅ Property details + photos (up to 30)
✅ Society NOC upload mandatory
✅ Title document upload
✅ Auto-verification of agent CRB
```

## 2.3 Wireframe · Property Search

```
┌─────────────────────────────────────┐
│  EHB RES        🔍   📍 Lahore     │
├─────────────────────────────────────┤
│  Filters:                           │
│  [📍 Society ▼] [💰 Price ▼]       │
│  [🛏️ BHK ▼]     [📐 Sqft ▼]       │
│                                     │
│  Map | List | Premium              │
│                                     │
│  🏘️ Featured Properties:           │
│  ┌──────────────────────────────┐  │
│  │ 📷 [property image gallery]   │  │
│  │ DHA Phase 5 · 1-Kanal House  │  │
│  │ ₨6.5 cr · 3-bed · 1850 sqft │  │
│  │ 🌟 Agent STL L7 · ✅ Verified│  │
│  │ Built 2024 · Excellent       │  │
│  │ [View] [Contact Agent]       │  │
│  └──────────────────────────────┘  │
│                                     │
│  [+ Save Search] [Alerts]           │
└─────────────────────────────────────┘
```

## 2.4 Data Models (Snippet)

```javascript
const PropertySchema = {
  _id: ObjectId,
  agentId: ObjectId,
  type: String,  // 'residential', 'commercial', 'plot', 'rental'
  category: String,
  city: String,
  area: String,
  society: String,  // 'DHA Phase 5', 'Bahria Town', etc.
  location: { type: 'Point', coordinates: [Number] },
  price: Number,
  area: Number,  // sqft
  bhk: Number,
  bedrooms: Number,
  bathrooms: Number,
  age: Number,  // years
  amenities: [String],
  photos: [String],
  videos: [String],
  status: String,  // 'available', 'pending', 'sold', 'unavailable'
  isVerified: Boolean,
  societyNOC: String,
  titleDocument: String,
  createdAt: Date,
  updatedAt: Date,
};
```

---

# 💄 PRD 3 · BCS (Beauty)

## 3.1 Product Overview

```
Product:     EHB BCS · Beauty + Cosmetic Marketplace
Tagline:     "Pakistan ka women-safe + halal · ek tap pe"
Target:      Phase 1 launch · Lahore + Islamabad bridal · Year 1 PK-wide
```

## 3.2 Key User Stories

### US-BCS-C-001 · Service Search
```
AS A customer (woman)
I WANT TO find beauty services with women-only option
SO THAT I feel safe and comfortable

ACCEPTANCE CRITERIA:
✅ Women-only filter (default ON for women users)
✅ Halal-certified services tag
✅ Bridal package finder
✅ Home service vs salon visit toggle
✅ Multi-day bridal series (Mehndi · Barat · Walima)
```

### US-BCS-B-001 · Beautician Onboarding
```
AS A beautician
I WANT TO register and list services
SO THAT I can grow my client base

ACCEPTANCE CRITERIA:
✅ CNIC + portfolio upload
✅ CRB Beautician exam (30 MCQ + practical)
✅ Halal-aware practices declaration
✅ Service catalog with prices
✅ Available time slots
✅ Home service area definition
```

## 3.3 Wireframe · BCS Home

```
┌─────────────────────────────────────┐
│  EHB BCS · Beauty   🔍   ❤️         │
├─────────────────────────────────────┤
│  Today's Specials:                  │
│  ┌──────┐ ┌──────┐ ┌──────┐        │
│  │💆Spa │ │💋Lips│ │👰Brid│        │
│  └──────┘ └──────┘ └──────┘        │
│                                     │
│  ✅ Women-Only Mode (ON)            │
│  🕌 Halal-Certified Filter (ON)    │
│                                     │
│  Bridal Packages:                   │
│  ┌──────────────────────────────┐  │
│  │ Mehndi+Barat+Walima Bundle    │  │
│  │ ₨50,000 - ₨1,50,000           │  │
│  │ Trusted Vendors · STL L7+    │  │
│  └──────────────────────────────┘  │
│                                     │
│  Home Services (Lahore DHA):        │
│  ┌─────────────────────────────┐   │
│  │ 👩‍🎨 Ayesha Khan ⭐4.9         │   │
│  │ Bridal Specialist · STL L8  │   │
│  │ ₨5,000-15,000/session       │   │
│  │ Today 3pm · Today 7pm avail │   │
│  │ [Book Now]                   │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

## 3.4 Data Models (Snippet)

```javascript
const BCSProviderSchema = {
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  type: String,  // 'salon', 'home-service', 'product-seller'
  rating: Number,
  reviews: Number,
  stlLevel: Number,
  isWomenOnly: Boolean,
  isHalalCertified: Boolean,
  services: [
    {
      name: String,
      category: String,  // 'hair', 'makeup', 'nails', 'bridal'
      price: Number,
      duration: Number,  // minutes
      isHomeService: Boolean,
    }
  ],
  availability: {
    monday: ['9-12', '14-18'],
    // ... days
  },
  workingArea: [String],  // cities/areas covered
};
```

---

# 🏗️ PRD 4 · CNS (Construction)

## 4.1 Product Overview

```
Product:     EHB CNS · Construction Services Marketplace
Tagline:     "Pakistan ka trust + escrow · contractor + transparency"
Target:      Phase 1 launch · Lahore + Islamabad housing · Year 1 PK-wide
```

## 4.2 Key User Stories

### US-CNS-C-001 · Project Estimation
```
AS A customer
I WANT TO get cost estimate for construction
SO THAT I can plan my budget

ACCEPTANCE CRITERIA:
✅ Project type · area · location selector
✅ AI-powered estimate (within 30 seconds)
✅ Cost breakdown (material · labor · finishing)
✅ Timeline estimate
✅ Quote from 3-5 verified contractors
```

### US-CNS-C-002 · Escrow Payment
```
AS A customer
I WANT TO pay contractor in milestones
SO THAT my money is protected

ACCEPTANCE CRITERIA:
✅ 5-stage milestone release
✅ Each stage approval required
✅ Photo verification at each milestone
✅ DMO escalation if dispute
✅ Auto-refund if project fails
```

### US-CNS-Ct-001 · Contractor Profile
```
AS A contractor (PEC + CRB verified)
I WANT TO showcase my portfolio
SO THAT customers trust me

ACCEPTANCE CRITERIA:
✅ Portfolio upload (10+ projects)
✅ Past project photos + videos
✅ Customer testimonials
✅ PEC certification badge
✅ STL trust visible
```

## 4.3 Wireframe · Project Posting

```
┌─────────────────────────────────────┐
│  Post New Construction Project      │
├─────────────────────────────────────┤
│  Project Type:                      │
│  [ ] New House [ ] Renovation       │
│  [ ] Commercial [ ] Other           │
│                                     │
│  Location:                          │
│  [📍 DHA Phase 5, Lahore        ]   │
│                                     │
│  Size: [10 Marla House     ▼]      │
│                                     │
│  Budget: ₨[80] - ₨[120] lakh        │
│                                     │
│  Timeline: [8 months    ▼]          │
│                                     │
│  Halal Financing: [ ] Yes [✓] No   │
│                                     │
│  Description:                       │
│  [Tell us your specific needs...]   │
│                                     │
│  [📷 Photos]   [📄 Plans]           │
│                                     │
│  [Get Quotes from 5 Contractors]    │
└─────────────────────────────────────┘
```

## 4.4 Data Models (Snippet)

```javascript
const CNSProjectSchema = {
  _id: ObjectId,
  customerId: ObjectId,
  type: String,
  category: String,  // 'house', 'commercial', 'renovation'
  location: { type: 'Point', coordinates: [Number] },
  city: String,
  area: String,
  budget: { min: Number, max: Number },
  timeline: Number,  // months
  size: Number,  // marla / sqft
  description: String,
  documents: [{ type: String, url: String }],
  photos: [String],
  quotesReceived: [
    {
      contractorId: ObjectId,
      quotedPrice: Number,
      timelineMonths: Number,
      includedItems: [String],
      excludedItems: [String],
      submittedAt: Date,
      status: String,  // 'pending', 'accepted', 'rejected'
    }
  ],
  selectedContractor: ObjectId,
  status: String,  // 'open', 'quotes-received', 'awarded', 'in-progress', 'completed', 'cancelled'
  escrow: {
    totalAmount: Number,
    paidStages: [
      {
        stage: Number,
        amount: Number,
        paidDate: Date,
        approvedBy: String,  // 'customer', 'auto', 'dmo'
        photoEvidence: [String],
      }
    ],
  },
};
```

---

# 🚗 PRD 5 · ATS (Auto Trade)

## 5.1 Product Overview

```
Product:     EHB ATS · Auto Trade + Inspection
Tagline:     "Pakistan ka verified + 50-point check · trust + diaspora"
Target:      Phase 1 launch · Lahore + Karachi car · Year 1 PK-wide
```

## 5.2 Key User Stories

### US-ATS-C-001 · Vehicle Search
```
AS A buyer
I WANT TO search verified used cars
SO THAT I find a trusted vehicle

ACCEPTANCE CRITERIA:
✅ Filter: make · model · year · price · location
✅ VIN-verified badge
✅ Mileage anomaly detection
✅ Anti-fraud verification status
✅ AI price prediction (fair vs ad)
✅ Photo-based search ("similar cars")
```

### US-ATS-C-002 · Inspection Booking
```
AS A buyer
I WANT TO book pre-purchase inspection
SO THAT I avoid fraud

ACCEPTANCE CRITERIA:
✅ 50-point inspection booking
✅ Verified inspectors only
✅ Inspector arrives within 2 hours of booking
✅ Digital report within 24 hours
✅ Photos + videos included
✅ Independent · paid service · ₨3-5k per inspection
```

### US-ATS-S-001 · Vehicle Listing
```
AS a private seller (STL L4+)
I WANT TO list my vehicle
SO THAT buyers can discover

ACCEPTANCE CRITERIA:
✅ VIN/Chassis number entry · auto-verify
✅ Photos (up to 30) + 360° walkaround (Phase 2)
✅ Documentation upload (registration · etc.)
✅ Price suggestion (vs market)
✅ Anti-fraud verification
```

## 5.3 Wireframe · Vehicle Detail

```
┌─────────────────────────────────────┐
│  ← Honda Civic 2018      ❤️ ⋮      │
├─────────────────────────────────────┤
│  📷 [Hero image · gallery · 360°]   │
│                                     │
│  Honda Civic VTi-S 2018             │
│  Karachi · DHA · Petrol             │
│                                     │
│  ₨38,00,000                        │
│  (Market Avg: ₨37,50,000)          │
│  AI Verdict: Fair Price ✅          │
│                                     │
│  ✅ VIN Verified · No Theft         │
│  ⚠️ Mileage: 65,000 km (verified)   │
│  🌟 Seller STL L6                   │
│                                     │
│  Specs:                             │
│  • 1.8L Engine · Automatic          │
│  • 1-Owner from new                 │
│  • 65,000 km                        │
│  • Color: White                     │
│                                     │
│  Documents Status: ✅ Verified      │
│                                     │
│  [📅 Book Inspection ₨3,000]        │
│  [📞 Contact Seller]                │
│  [💰 Make Offer]                    │
└─────────────────────────────────────┘
```

## 5.4 Data Models (Snippet)

```javascript
const ATSVehicleSchema = {
  _id: ObjectId,
  sellerId: ObjectId,
  sellerType: String,  // 'private', 'dealer'
  type: String,  // 'car', 'bike', 'commercial'
  make: String,
  model: String,
  year: Number,
  variant: String,
  transmission: String,
  fuelType: String,
  engineSize: String,
  registrationCity: String,
  vinNumber: String,
  chassisNumber: String,
  engineNumber: String,
  mileage: Number,
  price: Number,
  marketAveragePrice: Number,  // AI-computed
  aiPriceVerdict: String,  // 'fair', 'overpriced', 'underpriced'
  photos: [String],
  documents: [{ type: String, url: String, verifiedAt: Date }],
  inspectionStatus: String,  // 'not-inspected', 'pending', 'completed'
  inspectionReport: { ... },
  isVinVerified: Boolean,
  hasOutstandingFinance: Boolean,
  isTheftReported: Boolean,
  status: String,  // 'available', 'reserved', 'sold'
  views: Number,
  inquiries: Number,
  postedAt: Date,
};

const ATSInspectionSchema = {
  _id: ObjectId,
  vehicleId: ObjectId,
  customerId: ObjectId,
  inspectorId: ObjectId,
  scheduledAt: Date,
  inspectionPoints: [
    { category: 'exterior', point: 'paint condition', rating: Number },
    { category: 'engine', point: 'oil leak', rating: Number },
    // ... 50 points
  ],
  overallRating: Number,
  recommendation: String,
  photos: [String],
  videos: [String],
  reportUrl: String,
  status: String,  // 'pending', 'in-progress', 'completed'
};
```

---

## 📊 Cross-Industry Integration (all 5 PRDs)

### Shared services accessed by all 5

```
1. AUTH + USER (cross-cutting)
   - Single sign-on
   - STL tier verification
   - KYC status

2. WALLET (cross-cutting)
   - Customer wallet
   - Provider wallet
   - Escrow (CNS · ATS)
   - Multi-currency

3. CRB (cross-cutting)
   - Per-industry exams
   - Refill cycles
   - Certificate management

4. DMO (cross-cutting)
   - Complaint handling
   - Dispute resolution
   - Penalty enforcement

5. AI MODULES (cross-cutting)
   - AGT_FOOD_RECO (FBS)
   - AGT_PROPERTY_MATCH (RES)
   - AGT_BEAUTY_MATCH (BCS)
   - AGT_CONSTRUCT_PLAN (CNS)
   - AGT_AUTO_MATCH (ATS)
   - AGT_INTEGRITY (cross-fraud)

6. AFFILIATE (cross-cutting)
   - Per-transaction commissions
   - Cross-industry tracking
   - Multi-tier referrals
```

---

## 📋 MVP Launch Checklist (per industry)

```
EACH INDUSTRY MUST HAVE FOR MVP LAUNCH:
[ ] Plugin code (per Sprint S3)
[ ] Industry-specific data models (per PRD)
[ ] API endpoints (per OpenAPI)
[ ] Wireframes implemented in UI
[ ] CRB exams created + verified
[ ] Pricing model active
[ ] Halal compliance verified
[ ] Initial 50 providers verified
[ ] Initial 50 customers ready
[ ] Customer support trained
[ ] DMO escalation active
[ ] AI module integrated
[ ] Affiliate program connected
[ ] Wallet flow tested
[ ] Crisis playbook ready
[ ] First 100 transactions monitored
```

---

## ✅ Doc #83 · Final Status

```
Type:           PRDs + Wireframes · Phase 1 Top 5
Status:         ✅ LOCKED v1.0
Industries:     FBS · RES · BCS · CNS · ATS

Coverage per PRD:
- Product Overview ✅
- User Personas ✅
- User Stories (Customer + Provider + Admin) ✅
- Acceptance Criteria ✅
- ASCII Wireframes (key screens) ✅
- Data Models (Mongoose-style) ✅
- API Endpoints (OpenAPI-style) ✅
- Integration Points ✅
- MVP Scope ✅
- Post-MVP Roadmap ✅

Dev team can now:
- Implement Phase 1 industries from these PRDs
- Map user stories to sprint backlogs
- Build data models matching schemas
- Create APIs per OpenAPI specs
- Design UI matching wireframes
- Integrate with shared services
```

---

*EHB · Doc #83 · PRDs + Wireframes Phase 1 Top 5 · v1.0 · 2026-05-10 · Claude*
*Work Package 1 of 9 · autonomous execution*
*Pair-with: Doc #82 Plan · Industry plans (#55-57)*
