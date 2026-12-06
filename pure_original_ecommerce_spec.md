# PURE_ORIGINAL --- E-commerce Website Build Specification

> **Project:** pure_original\
> **Business:** Thrift clothing and vintage fashion\
> **Primary deliverable:** A complete, responsive e-commerce website
> with a highly expressive customer storefront and a separate,
> functional admin dashboard.\
> **Brand reference:** The supplied square logo (`logo.webp`, 1254 ×
> 1254 px).

------------------------------------------------------------------------

## 1. Project vision

Build a distinctive online thrift store for **pure_original**. The
website should feel like entering a carefully curated streetwear /
vintage clothing brand: expressive, raw, youthful, energetic, handmade,
and memorable.

This must be a real e-commerce application, not a static landing page or
a collection of disconnected UI mockups.

There are two connected experiences:

1.  **Customer storefront:** Discover products, browse collections,
    inspect product details, select available sizes, add items to a
    cart, complete checkout, and follow orders.
2.  **Admin dashboard:** Securely manage the catalogue, stock, product
    images, categories, orders, customers, promotions, and store
    information.

The storefront should be visually rich and animated. The admin should
remain visually consistent with the brand, but prioritize clarity,
speed, usability, and accurate information over decorative effects.

### Core principles

-   Make the supplied logo the source of truth for the visual identity.
-   Keep the website recognizably connected to the logo; do not replace
    its style with a generic luxury-fashion template.
-   Make products and their photographs the main focus. Decorative
    graphics must never make shopping difficult.
-   Design mobile-first, then refine tablet and desktop layouts.
-   All important controls must work: search, filters, sorting, cart,
    checkout, authentication, product management, order management, and
    dashboard navigation.
-   Use realistic product data and imagery for the prototype. Avoid
    generic placeholder blocks and empty pages.
-   Make stock and order data consistent across the storefront and
    admin.

------------------------------------------------------------------------

# 2. Exact logo description and visual identity

## 2.1 Overall composition

The supplied logo is a **square, high-contrast, distressed streetwear
graphic** on a nearly black textured background. It looks like a
handmade poster assembled from torn paper, paint, tape, chalk, and
graffiti-style marks.

The composition is centered and occupies most of the canvas, with torn
yellow-and-white paper details entering from the top-left and
bottom-right corners. The central brand lettering is the dominant
element.

The logo must be used as supplied. Do not recreate, retype, distort,
recolor, crop, or rearrange it when displaying the official logo asset.
Create separate decorative illustrations inspired by its visual language
for the website.

## 2.2 Background

-   Deep black / charcoal background.
-   Rough, grainy, irregular texture resembling black construction
    paper, a chalkboard, or a worn wall.
-   The texture is not a flat solid black; it contains subtle gray
    scratches, speckles, and uneven areas.
-   The corners have torn-paper details:
    -   Top-left: a diagonal strip of mustard-yellow paper with a rough
        white torn edge.
    -   Bottom-right: a similar diagonal yellow strip with white torn
        edges.
-   Preserve the dark background as the main visual foundation.

## 2.3 Main wordmark: "PURE"

-   The word **PURE** is written in extremely large, uppercase, heavy,
    condensed sans-serif lettering.
-   Letters are black and sit on an irregular white / light-gray
    torn-paper panel.
-   The white panel is rough, ripped, uneven, and distressed rather than
    a clean rectangle.
-   The panel is slightly tilted and has visible scratches, creases,
    folds, gray marks, and worn paper texture.
-   The lettering is tightly packed, bold, and dominant.
-   A small white registered trademark symbol **®** appears to the right
    of the main wordmark.
-   A strip of semi-transparent, crumpled gray tape crosses the
    upper-left area of the white paper panel.

## 2.4 Secondary wordmark: "ORIGINAL"

-   The word **ORIGINAL** appears directly beneath "PURE".
-   It is also uppercase, very large, bold, condensed, and black.
-   It sits on a wide mustard-yellow / golden-yellow torn-paper strip.
-   The yellow paper has rough ripped edges, creases, scratches, and a
    distressed print texture.
-   The strip is angled slightly and overlaps the visual area beneath
    the white "PURE" panel.
-   Small paint drips and splashes extend from parts of the yellow
    paper.
-   This yellow strip is the strongest color accent in the composition.

## 2.5 Supporting text: "THRIFT & VINTAGE"

-   Positioned beneath "ORIGINAL".
-   Written in white, uppercase, expressive handwritten brush / chalk
    lettering.
-   The lettering is slanted, irregular, and energetic, like it was
    drawn by hand with a chalk marker or paint pen.
-   A rough mustard-yellow hand-drawn underline sweeps beneath the
    phrase.
-   Preserve the contrast between the heavy block typography above and
    the handwritten style below.

## 2.6 Illustrations and graphic elements

The logo includes several distinctive hand-drawn and collage-like
elements:

-   **Yellow crown:** A rough, hand-drawn mustard-yellow crown above the
    word "PURE". It has uneven lines and a graffiti/sketch quality.
-   **Large globe:** A white, hand-drawn wireframe globe behind and to
    the upper-right of the main wordmark. It has curved longitude and
    latitude lines, an imperfect chalk-like stroke, and partial overlap
    with the paper lettering.
-   **Small globe:** A smaller white wireframe globe centered below the
    "THRIFT & VINTAGE" text, with thin horizontal white lines extending
    to either side.
-   **White arrow:** A loose, hand-drawn white arrow on the left side,
    pointing upward toward the main lettering.
-   **Yellow directional marks:** Short, rough yellow strokes and
    arrow-like marks around the left and right sides of the composition.
-   **Paint splatters:** Small yellow dots and irregular splashes
    scattered around the central artwork.
-   **Tape:** Crumpled, semi-transparent gray tape pieces appear around
    the main paper collage, including one near the upper-left and
    another near the lower-right.
-   **Paper fragments:** Torn white and yellow paper edges, especially
    at the top-left and bottom-right corners.
-   **Distressing:** Scratches, grain, ink wear, paper fibers, folds,
    rough edges, and imperfect hand-rendered outlines throughout.

These are not random decorations. They create the brand's handmade,
underground, vintage, streetwear identity.

## 2.7 Brand personality

Translate the logo into these design attributes:

-   Streetwear and thrift culture.
-   Vintage and retro.
-   Handmade / DIY poster aesthetic.
-   Youthful, bold, expressive, and rebellious.
-   Urban graffiti and skate-inspired visual language.
-   Curated and authentic rather than corporate.
-   Imperfect by design: rough edges, paper layers, chalk strokes, and
    hand-drawn marks.

Do not make the interface look childish, messy to the point of being
unusable, or like a generic graffiti game. The visual treatment should
be intentional and art-directed.

------------------------------------------------------------------------

# 3. Design system

## 3.1 Color palette

Use the logo as the color reference. The following are practical UI
color approximations, not claims about exact sampled pixel values.

  Role                   Color                     Suggested value
  ---------------------- ------------------------- -----------------
  Main background        Near-black                `#090909`
  Secondary background   Charcoal                  `#151515`
  Elevated surface       Dark gray                 `#202020`
  Main text on dark      Chalk white               `#F2F0E9`
  Secondary text         Muted gray                `#A7A7A2`
  Brand yellow           Mustard / golden yellow   `#F5B900`
  Deep yellow            Dark golden yellow        `#D99A00`
  Paper white            Off-white                 `#E9E7E0`
  Borders                Soft charcoal gray        `#383838`
  Error                  Muted red                 `#D94A45`
  Success                Muted green               `#5F9C70`

Yellow is the signature accent. Use it for important calls to action,
selected states, highlights, price emphasis, small illustrations, and
active navigation. Do not turn every element yellow.

## 3.2 Typography

Use a deliberate pairing:

-   **Display headings:** A heavy, condensed uppercase sans-serif font.
    Suggested options: Anton, Bebas Neue, or a similar locally available
    font.
-   **Body and interface:** A clean, readable sans-serif such as Inter,
    Manrope, or equivalent.
-   **Handwritten accents:** A chalk / brush / marker-style font for
    selected decorative labels, short slogans, and section accents.
    Suggested options: Caveat, Permanent Marker, or a similar font.
-   **Prices and product information:** Use a highly legible sans-serif,
    not a decorative font.

Typography rules:

-   Large uppercase headings with tight line-height.
-   Use slight rotation only for selected display elements, not body
    copy.
-   Handwritten fonts are accents, not the primary reading font.
-   Maintain good contrast and legibility on mobile.
-   Avoid using too many font families.

## 3.3 Textures and visual materials

Build a small reusable visual texture library:

1.  Black chalkboard / rough paper background.
2.  White torn-paper panel.
3.  Mustard-yellow ripped-paper strip.
4.  Chalk line / chalk underline.
5.  Hand-drawn arrow and pointer.
6.  Hand-drawn crown.
7.  Wireframe globe.
8.  Paint splatter and small dots.
9.  Crumpled tape.
10. Rough hand-drawn circle / highlight.
11. Distressed stamp / label.

Use CSS masks, SVG assets, subtle noise overlays, and transparent
texture images where appropriate. Prefer lightweight reusable assets
over large images repeated everywhere.

**Important:** Chalk and paper effects should be decorative layers, not
filters that make product photographs or interface text hard to see.

## 3.4 Shape language

-   Avoid a fully rounded, generic SaaS aesthetic.
-   Use mostly square or slightly rounded panels.
-   Use torn-paper edges selectively for section headings, campaign
    banners, and labels.
-   Use hand-drawn circles or underlines to highlight selected content.
-   Buttons can have slightly irregular borders or a paper-label
    treatment, but must remain easy to recognize and click.
-   Product cards should have consistent image ratios and clear
    information hierarchy.

## 3.5 Iconography

Use a consistent outline icon set for standard UI actions: search, user,
heart, shopping bag, cart, menu, filter, close, arrow, settings,
package, and chart.

Use custom hand-drawn SVG illustrations for brand-specific decoration.
Do not mix many unrelated icon styles.

------------------------------------------------------------------------

# 4. Motion and animation direction

The storefront should feel alive. Motion is a major part of the brand
experience, not an afterthought.

## 4.1 General motion language

-   Fast, confident, slightly playful movement.
-   Small rotations, sketch-like reveals, paper sliding, marker drawing,
    and ink / paint appearances.
-   Use smooth easing and staggered entrances.
-   Motion should reinforce the handmade collage aesthetic.
-   Avoid excessive bouncing, constant movement, or effects that slow
    down shopping.

## 4.2 Required storefront animations

### Initial loading / intro

Create a short branded intro on the first visit or first page load:

1.  Dark textured background appears.
2.  A rough chalk line or hand-drawn underline is animated.
3.  The crown or small decorative marks are drawn in.
4.  The PURE ORIGINAL wordmark appears using a subtle paper-layer
    reveal.
5.  The home page content enters.

Keep it short and skippable. Do not force visitors to watch a long
animation on every navigation. Respect reduced-motion preferences and
avoid blocking access to shopping.

### Header

-   Header elements fade / slide into position.
-   Navigation links receive a chalk underline or marker stroke on
    hover.
-   Cart icon can make a small, restrained movement when an item is
    added.
-   Mobile menu opens with a smooth panel reveal.

### Hero section

-   Large headline enters with staggered words or lines.
-   Torn-paper label slides or rotates into place.
-   Decorative arrows, crown, dots, and chalk marks draw in.
-   Hero product image or editorial image has a subtle reveal / parallax
    effect.
-   Main call-to-action receives a tactile hover response.

### Product cards

-   Product image gently scales on hover.
-   If a second image exists, transition to it on hover.
-   A small "NEW", "VINTAGE", "RARE FIND", or category label can appear
    as a paper tag.
-   Quick-add or view action appears smoothly.
-   Favorite icon animates when toggled.
-   Use a small, controlled rotation or lift; do not make cards
    unstable.

### Product details

-   Product image gallery transitions smoothly.
-   Selecting a size updates the selected-state marker.
-   Add-to-cart action gives immediate visual feedback.
-   Quantity and availability changes should be clear.
-   Use subtle transitions for accordions and tabs.

### Cart and checkout

-   Cart drawer slides in from the side on desktop and from the bottom
    or side on mobile.
-   Added products appear with a short entrance animation.
-   Quantity changes update totals smoothly.
-   Checkout steps transition cleanly.
-   Never delay important cart or payment feedback for decorative
    animation.

### Scroll interactions

-   Section headings can reveal with a chalk-stroke underline.
-   Torn-paper labels can enter with a small rotation.
-   Decorative illustrations can move slightly with scroll.
-   Use restrained parallax only on large decorative background
    elements.
-   Avoid scroll-jacking.

### Micro-interactions

-   Buttons: subtle press depth and hover treatment.
-   Links: hand-drawn underline.
-   Checkboxes and filters: clear animated selected state.
-   Toast messages: short slide / fade.
-   Empty states: small hand-drawn illustration.
-   Loading states: branded chalk spinner or skeletons.

## 4.3 Motion accessibility and performance

-   Respect `prefers-reduced-motion`.
-   Provide a reduced-motion mode with essential transitions only.
-   Avoid large animated video backgrounds.
-   Keep animations GPU-friendly where possible.
-   Lazy-load below-the-fold media.
-   Do not animate every element simultaneously.
-   Ensure animations do not cause layout shifts or interfere with
    keyboard navigation.

------------------------------------------------------------------------

# 5. Customer storefront --- complete page requirements

## 5.1 Home page

The home page should immediately communicate the brand and lead visitors
toward products.

### Header / navigation

Include:

-   Official logo.
-   Home.
-   Shop / All products.
-   New arrivals.
-   Categories or collections.
-   About / Our story.
-   Contact.
-   Search.
-   Account / Login.
-   Wishlist / Favorites (if implemented).
-   Shopping bag / cart with live item count.

Desktop: - A strong horizontal header. - It may become sticky after
scrolling. - Keep navigation compact and clear.

Mobile: - Logo and cart remain easy to access. - Use a well-designed
animated menu drawer. - Search should be accessible without navigating
through multiple screens.

### Hero section

-   Large brand statement, for example: "FIND YOUR NEXT ORIGINAL."
-   Supporting copy that explains the thrift / vintage concept.
-   Main CTA: "SHOP NOW".
-   Secondary CTA: "DISCOVER THE COLLECTION".
-   Use the official logo or a carefully art-directed product /
    editorial image.
-   Include chalk-drawn arrows, crown, globe, paper strips, paint marks,
    and hand-drawn underlines.
-   Keep text readable and CTAs visible without excessive scrolling.

### New arrivals

-   Show the latest published products.
-   Product cards with image, name, price, availability, and quick
    action.
-   Link to the complete collection.

### Shop by category

Categories should be manageable from the admin dashboard. Example
starting categories:

-   T-shirts
-   Hoodies & Sweatshirts
-   Jackets
-   Pants
-   Jeans
-   Shirts
-   Accessories
-   Other / Miscellaneous

Do not hardcode the catalogue to only these categories. Admins should be
able to add, edit, reorder, and deactivate categories.

### Featured / curated collection

A visually strong editorial section for selected pieces, themed drops,
or curated outfits.

### Brand story teaser

A short explanation of the thrift / vintage identity with a link to the
About page.

### Promotional banner

A configurable campaign area for announcements, special drops, or
promotions. It should be editable from the admin.

### Instagram / social section

A section for the brand's social content or a configurable link to its
social profile. Do not build a fake live feed if no social integration
exists.

### Footer

Include:

-   Logo.
-   Short brand description.
-   Shop links.
-   Customer service links.
-   Contact details.
-   Social links.
-   Shipping / returns information.
-   Privacy policy and terms.
-   Copyright.

All footer content should be editable in the admin or through
configuration.

## 5.2 Shop / catalogue page

This is the main product discovery page.

Required functionality:

-   Display all active, published products.
-   Search by product name and relevant keywords.
-   Filter by category.
-   Filter by size when applicable.
-   Filter by price range.
-   Filter by availability / in-stock status.
-   Optional filters for condition, color, brand, or style if product
    data supports them.
-   Sort by newest, price low-to-high, price high-to-low, and featured.
-   Clear all filters.
-   Show active filter chips.
-   Show result count.
-   Pagination or load-more / infinite scrolling, implemented
    accessibly.
-   Preserve filters in the URL where practical so users can share a
    filtered collection.

Product grid: - Consistent image ratio. - Responsive columns: 2 on small
mobile, 2--3 on larger mobile / tablet, 3--4 on desktop depending on
width. - Product name and price always visible. - Stock / sold-out state
visible. - Quick view or quick add where appropriate. - A small visual
label for new arrivals, featured products, or sale items.

Provide polished loading, empty, and error states.

## 5.3 Product detail page

Every product needs its own shareable URL.

Display:

-   Product name.
-   Price.
-   Sale price and original price when relevant.
-   Main product image.
-   Additional image gallery.
-   Image zoom or full-screen view.
-   Category / collection.
-   Product description.
-   Size selection when applicable.
-   Color / variation selection only when applicable.
-   Condition of the item.
-   Brand field when relevant.
-   Stock / availability.
-   Quantity selector, limited by available stock.
-   Add to cart.
-   Add to wishlist / favorites.
-   Shipping and returns information.
-   Related / similar products.

### Important thrift-specific product behavior

Thrift stock often consists of unique, one-off pieces. The product model
must support:

-   One-of-one items.
-   Multiple units of the same item.
-   Size-specific stock.
-   Products with no size variation.
-   Products with condition notes.
-   Products that become sold out.
-   Products that are archived without losing their historical order
    records.

If an item is unique and has been sold, prevent another customer from
purchasing it. Stock must be validated on the server at checkout, not
only in the browser.

Do not display a size selector for products that do not use sizes. Make
unavailable sizes visibly disabled.

## 5.4 Search

-   Search overlay or dedicated search page.
-   Search product names, descriptions, categories, and relevant tags.
-   Show suggested products while typing if practical.
-   Show a clear no-results state.
-   Provide a way to clear the search.
-   Search must work on mobile and desktop.

## 5.5 Cart

Implement a persistent cart experience.

Cart drawer: - Opens after adding an item or clicking the cart icon. -
Shows product thumbnail, name, selected size / variation, unit price,
quantity, and line total. - Allows quantity updates where stock
permits. - Allows item removal. - Displays subtotal. - Displays shipping
cost if it can be calculated at this stage; otherwise explain that it
will be calculated at checkout. - Shows estimated total when possible. -
CTA to checkout. - CTA to continue shopping. - Empty-cart illustration
using the brand's hand-drawn visual style.

Full cart page: - Same functionality in a more spacious layout. -
Validate stock again when the cart is opened and before checkout. -
Handle price changes and unavailable items gracefully. - Do not let the
cart show a quantity greater than current available stock.

Cart should persist across refreshes for guests and signed-in customers,
using an appropriate secure strategy.

## 5.6 Checkout

Build a clear, low-friction checkout process.

Suggested steps:

1.  Customer information.
2.  Delivery address and contact details.
3.  Shipping method.
4.  Payment method.
5.  Order review and confirmation.

Collect only the information needed to fulfil the order.

Checkout should support configurable payment methods. For a market where
cash on delivery is used, allow the admin to enable or disable COD.
Online payment should only be shown when a real payment provider has
been configured and tested. Never present a fake payment success screen.

Required behavior:

-   Validate all fields.
-   Show useful inline errors.
-   Recheck product availability and prices on the server.
-   Calculate shipping and totals on the server.
-   Create an order with a unique order number.
-   Save a snapshot of product names, prices, selected variations, and
    quantities so later product edits do not change old orders.
-   Show a confirmation page with order summary and next steps.
-   Prevent accidental duplicate submissions.
-   Send order confirmation through a configured email / messaging
    integration if available; otherwise provide a clear confirmation
    page and leave the integration point documented.

## 5.7 Customer account

Provide:

-   Register.
-   Login.
-   Logout.
-   Forgot password / password reset.
-   Profile details.
-   Saved delivery addresses (optional).
-   Order history.
-   Order detail page.
-   Order status.
-   Wishlist / favorites.

Guest checkout should remain possible if the business wants it. Make
this a configurable decision rather than forcing account creation.

## 5.8 Order tracking

Customers should be able to see the status of their order.

Possible statuses:

-   Pending confirmation.
-   Confirmed.
-   Processing.
-   Ready / dispatched.
-   Shipped / out for delivery.
-   Delivered.
-   Cancelled.
-   Returned / refunded (if returns are supported).

Only show statuses that match the actual business workflow. The admin
must be able to update order status, and the customer view must reflect
the update.

## 5.9 About page

Tell the brand story in a visual way:

-   What pure_original represents.
-   The idea behind thrift and vintage clothing.
-   The focus on finding distinctive pieces.
-   Brand values and curation approach.
-   A strong visual layout using torn-paper headings, chalk
    illustrations, and editorial photography.

Do not invent a founder biography or claims about sourcing practices.
Use editable content supplied by the business owner.

## 5.10 Contact page

Include configurable:

-   Contact form.
-   Email.
-   Phone / messaging contact.
-   Social links.
-   Business hours if supplied.
-   FAQ link.

Contact form requirements: - Validate fields. - Include spam
protection. - Show success and error feedback. - Store submissions
securely or send them to a configured destination. - Do not expose
private admin contact details.

## 5.11 FAQ, shipping, returns, privacy, and terms

Create dedicated pages or editable content sections for:

-   Frequently asked questions.
-   Shipping and delivery.
-   Returns and exchanges.
-   Privacy policy.
-   Terms and conditions.

Do not invent legal promises, delivery times, or return policies. These
must be supplied and configurable by the business owner.

------------------------------------------------------------------------

# 6. Admin dashboard

The admin dashboard is a separate protected interface, for example under
`/admin`.

It must be fully functional and connected to the same database as the
storefront.

## 6.1 Admin authentication and access control

-   No public admin registration.
-   Admin accounts are created securely through a controlled process.
-   Protected admin routes.
-   Secure password hashing.
-   Session management.
-   Logout.
-   Role-based access control if multiple staff members are supported.
-   Never rely only on hiding admin links in the frontend; enforce
    authorization on the server.
-   Prevent customers from accessing admin APIs or pages.
-   Log important administrative actions where appropriate.

Suggested roles:

-   **Owner / Super Admin:** Full access to all settings and data.
-   **Manager:** Products, stock, orders, customers, and promotions.
-   **Staff:** Limited access based on permissions.

If roles are not needed for the first release, implement a secure
single-admin setup while keeping the architecture ready for roles later.

## 6.2 Dashboard overview

The first admin screen should provide a useful snapshot of store
performance.

KPI cards:

-   Total revenue for the selected period.
-   Number of orders.
-   Average order value.
-   Products currently published.
-   Low-stock products.
-   Out-of-stock products.
-   Pending orders.

Charts:

-   Revenue over time.
-   Orders over time.
-   Best-selling products.
-   Sales by category if category data is available.
-   Order status distribution.

Other dashboard panels:

-   Recent orders.
-   Latest customer activity where appropriate.
-   Low-stock alerts.
-   Products requiring attention.
-   Quick actions: Add product, View orders, Manage stock.

Dashboard requirements:

-   Date-range filter.
-   Correct currency formatting.
-   Clear empty states when there is no sales data.
-   Metrics must come from real order data, not hardcoded demo numbers.
-   Distinguish gross sales, discounts, shipping, refunds, and net
    revenue where those concepts are implemented.

## 6.3 Product management

Admin must be able to:

-   View all products in a searchable table / grid.
-   Add a product.
-   Edit a product.
-   Duplicate a product.
-   Publish / unpublish a product.
-   Mark a product as featured.
-   Archive a product.
-   Delete a product only with appropriate confirmation and safeguards.
-   Manage product images.
-   Reorder product images.
-   Set a primary image.
-   Set price and optional sale price.
-   Assign category and tags.
-   Add description.
-   Set condition.
-   Set brand, color, and other optional attributes.
-   Define whether the item uses sizes / variations.
-   Set stock quantity.
-   Set SKU or internal reference.
-   Set SEO title and description where supported.

### Product form fields

Recommended fields:

  Field              Description
  ------------------ --------------------------------------------
  Name               Public product name
  Slug               URL-friendly unique identifier
  Description        Product details
  Price              Selling price
  Compare-at price   Optional original price for a discount
  Category           Product category
  Tags               Search and collection tags
  Images             Multiple images, with primary image
  Condition          New, excellent, very good, good, or custom
  Brand              Optional clothing brand
  Size mode          No size / single size / multiple sizes
  Variants           Size or other variation options
  Stock              Quantity per product or variant
  SKU                Optional unique internal reference
  Status             Draft / Published / Archived
  Featured           Whether it appears in featured sections
  SEO                Optional metadata

Condition labels must be configurable. Do not assume every thrift item
has the same condition scale.

## 6.4 Inventory management

-   Track stock at product level or variant level.
-   Support unique one-off pieces.
-   Show current stock.
-   Show low-stock warnings.
-   Show out-of-stock products.
-   Allow authorized admins to adjust stock.
-   Record stock adjustments with timestamp, reason, and admin identity
    where practical.
-   Prevent negative stock.
-   Reserve or validate stock safely during checkout according to the
    chosen order workflow.
-   Release stock when an order is cancelled if it had been reserved.
-   Avoid overselling when two customers attempt to buy the same last
    item.

## 6.5 Order management

Admin order list:

-   Order number.
-   Date.
-   Customer.
-   Total.
-   Payment method.
-   Payment status.
-   Fulfilment / order status.
-   Search and filters.
-   Sort by newest, oldest, value, or status.

Order detail:

-   Customer contact details.
-   Delivery address.
-   Ordered products.
-   Product image snapshots where available.
-   Selected size / variation.
-   Quantity.
-   Unit price and line total.
-   Subtotal.
-   Shipping.
-   Discount.
-   Final total.
-   Payment method and status.
-   Internal notes.
-   Order timeline / status history.

Admin actions:

-   Confirm order.
-   Change order status.
-   Mark payment status where appropriate.
-   Add internal note.
-   Cancel order with reason.
-   Print or export an order summary.
-   Contact customer through configured contact options.

Do not allow arbitrary status changes that create impossible transitions
without a confirmation or a clear override.

## 6.6 Customer management

-   List customers.
-   Search by name, email, or phone.
-   View customer profile.
-   View order history.
-   View total order count and spend when available.
-   View saved addresses if supported.
-   Add internal notes if needed.
-   Do not expose passwords or sensitive authentication data.
-   Respect privacy and limit access to customer information.

## 6.7 Category and collection management

-   Create, edit, reorder, activate, and deactivate categories.
-   Add category image / banner.
-   Add category description.
-   Manage collections such as New Arrivals, Featured, Vintage Picks, or
    seasonal drops.
-   Set collection visibility.
-   Configure collection ordering.

## 6.8 Promotions and discounts

If included in the first release:

-   Create discount codes.
-   Set fixed or percentage discount.
-   Set start and end dates.
-   Set usage limits.
-   Set minimum order value.
-   Set eligible products or categories.
-   Enable / disable a promotion.
-   Validate discounts on the server.
-   Show discounts clearly in cart, checkout, and order records.

## 6.9 Content and storefront settings

Allow the admin to manage:

-   Hero heading and supporting text.
-   Hero images.
-   Promotional banner.
-   Featured products.
-   Homepage section visibility and ordering.
-   About content.
-   Contact details.
-   Social links.
-   FAQ entries.
-   Shipping and returns content.
-   Footer content.
-   Store logo / secondary brand assets where appropriate.

The official logo should remain visually unchanged. Admins may upload
supporting campaign imagery without changing the official brand mark.

## 6.10 Store settings

Provide settings for:

-   Store name.
-   Currency.
-   Locale / language.
-   Contact details.
-   Shipping zones and rates.
-   Payment methods.
-   Order number format.
-   Tax settings if applicable.
-   Low-stock threshold.
-   Customer account / guest checkout behavior.
-   Notification settings.
-   Social links.

Keep country-specific rules configurable. Do not hardcode shipping
costs, tax rates, payment credentials, or delivery promises.

## 6.11 Reports and exports

Useful reports:

-   Sales by date range.
-   Orders by status.
-   Best-selling products.
-   Inventory status.
-   Low-stock report.
-   Customer order history.

Allow CSV export for appropriate tables and reports. Ensure exports
respect admin permissions and do not expose unnecessary customer data.

------------------------------------------------------------------------

# 7. Data model and application behavior

Design the database around real relationships, not just frontend mock
data.

Suggested entities:

## User

-   id
-   name
-   email
-   passwordHash
-   phone
-   role
-   createdAt
-   updatedAt

## Address

-   id
-   userId (nullable for guest orders where appropriate)
-   recipientName
-   phone
-   addressLine
-   city
-   region
-   postalCode
-   country
-   createdAt

## Product

-   id
-   name
-   slug
-   description
-   price
-   compareAtPrice (nullable)
-   condition
-   brand (nullable)
-   categoryId
-   status
-   featured
-   sizeMode
-   sku (nullable)
-   createdAt
-   updatedAt
-   publishedAt

## ProductImage

-   id
-   productId
-   imageUrl
-   altText
-   sortOrder
-   isPrimary

## ProductVariant

-   id
-   productId
-   name / size
-   sku (nullable)
-   stockQuantity
-   priceOverride (nullable)

A product without variants should still have a stock quantity at product
level. Do not force every product to have a size variant.

## Category

-   id
-   name
-   slug
-   description
-   imageUrl
-   sortOrder
-   isActive

## Collection

-   id
-   name
-   slug
-   description
-   imageUrl
-   isActive
-   sortOrder

## CollectionProduct

-   collectionId
-   productId
-   sortOrder

## Cart

-   id
-   userId (nullable)
-   guestToken (securely managed)
-   createdAt
-   updatedAt

## CartItem

-   id
-   cartId
-   productId
-   variantId (nullable)
-   quantity

## Order

-   id
-   orderNumber
-   userId (nullable for guest checkout)
-   customerName
-   customerEmail
-   customerPhone
-   shippingAddressSnapshot
-   subtotal
-   shippingCost
-   discountTotal
-   grandTotal
-   currency
-   paymentMethod
-   paymentStatus
-   orderStatus
-   customerNote
-   internalNote
-   createdAt
-   updatedAt

## OrderItem

-   id
-   orderId
-   productId (nullable if product is later deleted)
-   productNameSnapshot
-   productImageSnapshot
-   variantNameSnapshot
-   unitPrice
-   quantity
-   lineTotal

## StockAdjustment

-   id
-   productId
-   variantId (nullable)
-   quantityChange
-   reason
-   adminUserId
-   createdAt

## Discount

-   id
-   code
-   type
-   value
-   minimumOrderValue
-   usageLimit
-   usedCount
-   startsAt
-   expiresAt
-   isActive

## WishlistItem

-   id
-   userId
-   productId
-   createdAt

## ContactMessage

-   id
-   name
-   email
-   subject
-   message
-   status
-   createdAt

## StoreSettings

Use a structured settings model or dedicated related tables for
shipping, payment, homepage content, and store configuration.

The final schema may differ, but it must preserve the behaviors above,
especially stock safety, historical order snapshots, and secure admin
access.

------------------------------------------------------------------------

# 8. Technical and implementation expectations

The implementing agent may choose the project's exact framework and
libraries based on the existing repository. Do not replace a working
project structure without a clear reason.

If starting from scratch, use a modern full-stack architecture with:

-   A component-based frontend.
-   Server-side API / actions for trusted operations.
-   A relational database.
-   ORM or well-structured data-access layer.
-   Secure authentication.
-   Image storage suitable for product photography.
-   Server-side validation.
-   Responsive styling.
-   An animation library only where it adds value.

### Architecture rules

-   Keep storefront and admin components logically separated.
-   Reuse shared product, price, image, and order components where
    appropriate.
-   Keep business logic out of presentation components.
-   Validate important data on the server.
-   Protect admin routes and endpoints.
-   Never put secrets or private API keys in frontend code.
-   Use environment variables for credentials.
-   Add database migrations and seed data.
-   Use meaningful loading, error, and empty states.
-   Use reusable components and consistent design tokens.
-   Add basic tests for checkout totals, stock validation,
    authorization, and order status updates.

### Product images

-   Use optimized image formats and responsive sizes.
-   Preserve image quality; thrift products need clear photographs.
-   Support multiple photos per product.
-   Include alt text.
-   Lazy-load images below the fold.
-   Avoid stretching or cropping important clothing details.
-   Provide a consistent image frame while allowing the product itself
    to be fully visible.
-   Use a neutral or brand-compatible background for product
    photography; the distressed background should not compete with the
    item.

### SEO and sharing

-   Unique title and description per product.
-   Clean product URLs.
-   Open Graph metadata.
-   Product image previews when shared.
-   Sitemap and robots configuration.
-   Semantic page structure.
-   Descriptive image alt text.

### Accessibility

-   Keyboard-accessible navigation and dialogs.
-   Visible focus states.
-   Labels for all form controls.
-   Correct contrast.
-   Accessible error messages.
-   Semantic buttons and links.
-   Reduced-motion support.
-   Do not communicate stock or status using color alone.

------------------------------------------------------------------------

# 9. Responsive behavior

## Mobile

Mobile is a first-class experience, not a reduced desktop layout.

-   Compact header with accessible menu, search, and cart.
-   Product grid usually two columns where image and text remain
    readable.
-   Large tap targets.
-   Easy size selection.
-   Sticky add-to-cart area on product pages where useful.
-   Cart drawer / sheet optimized for narrow screens.
-   Checkout forms with minimal friction.
-   Avoid hover-only interactions.
-   Keep decorative effects lighter to preserve performance.

## Tablet

-   Use flexible product grids.
-   Preserve clear spacing and hierarchy.
-   Adapt navigation without squeezing desktop links.

## Desktop

-   Use the full editorial brand experience.
-   Wider product imagery and richer hover states.
-   More expansive hero composition.
-   Clear max-widths so text does not become too wide.
-   Admin tables and dashboard charts can use available width.

------------------------------------------------------------------------

# 10. Suggested routes

The route names can be adjusted to match the framework, but all required
destinations must exist.

## Public storefront

-   `/` --- Home
-   `/shop` --- All products
-   `/category/[slug]` --- Category
-   `/collection/[slug]` --- Collection
-   `/product/[slug]` --- Product detail
-   `/search` --- Search results
-   `/cart` --- Cart
-   `/checkout` --- Checkout
-   `/checkout/success` --- Confirmation
-   `/login` --- Login
-   `/register` --- Registration
-   `/forgot-password` --- Password reset request
-   `/account` --- Customer account
-   `/account/orders` --- Order history
-   `/account/orders/[id]` --- Order detail
-   `/wishlist` --- Wishlist
-   `/about` --- About
-   `/contact` --- Contact
-   `/faq` --- FAQ
-   `/shipping-returns` --- Shipping and returns
-   `/privacy` --- Privacy
-   `/terms` --- Terms

## Admin

-   `/admin/login` --- Admin login
-   `/admin` --- Dashboard
-   `/admin/products` --- Product list
-   `/admin/products/new` --- Create product
-   `/admin/products/[id]` --- Edit product
-   `/admin/categories` --- Categories
-   `/admin/collections` --- Collections
-   `/admin/inventory` --- Inventory
-   `/admin/orders` --- Orders
-   `/admin/orders/[id]` --- Order detail
-   `/admin/customers` --- Customers
-   `/admin/customers/[id]` --- Customer detail
-   `/admin/discounts` --- Promotions
-   `/admin/content` --- Homepage and page content
-   `/admin/reports` --- Reports
-   `/admin/settings` --- Store settings
-   `/admin/team` --- Admin users and roles, if roles are enabled

------------------------------------------------------------------------

# 11. Seed data and demo readiness

The first implementation should include believable sample data so every
screen can be evaluated.

Create a starter catalogue with a varied selection of thrift products,
for example:

-   Vintage graphic T-shirt.
-   Oversized sweatshirt.
-   Classic denim jacket.
-   Retro sports jacket.
-   Straight-fit jeans.
-   Vintage button-up shirt.
-   Hoodie.
-   Cap or accessory.

For each sample product, provide:

-   Name.
-   Description.
-   Price.
-   Category.
-   Condition.
-   Size or no-size configuration.
-   Stock.
-   One or more appropriate product images.
-   Published / featured state.

Use realistic image assets, not the same image repeated for every
product. Make it clear which data is demo data and make it easy to
replace through the admin.

Seed a few orders in different statuses so the admin dashboard, order
filters, and charts can be demonstrated. Do not mix demo metrics with
real production data.

------------------------------------------------------------------------

# 12. Quality and acceptance checklist

The project is not complete until the following can be tested.

## Brand and visual design

-   [ ] The official logo is displayed without distortion.
-   [ ] The site uses the black / chalk-white / mustard-yellow identity.
-   [ ] Torn-paper, chalk, tape, crown, globe, arrows, and paint details
    are used consistently.
-   [ ] Typography reflects the contrast between heavy condensed
    lettering and handwritten accents.
-   [ ] The storefront feels distinctive and highly animated without
    becoming difficult to use.
-   [ ] The admin remains clean and practical while retaining brand
    identity.

## Storefront

-   [ ] Home page sections work and are responsive.
-   [ ] Catalogue loads real product records.
-   [ ] Search works.
-   [ ] Filters and sorting work together.
-   [ ] Product pages show accurate information and images.
-   [ ] Product sizes / variations work where applicable.
-   [ ] Sold-out and one-of-one items cannot be oversold.
-   [ ] Wishlist works if enabled.
-   [ ] Cart supports add, update, remove, and persistence.
-   [ ] Cart totals are correct.
-   [ ] Checkout validates data and stock on the server.
-   [ ] Orders are saved correctly.
-   [ ] Order confirmation works.
-   [ ] Customer account and order history work if enabled.
-   [ ] Contact and informational pages work.

## Admin

-   [ ] Admin authentication is secure.
-   [ ] Unauthorized users cannot access admin pages or APIs.
-   [ ] Dashboard metrics use real database data.
-   [ ] Products can be created, edited, published, archived, and
    managed.
-   [ ] Product images can be uploaded and reordered.
-   [ ] Categories and collections can be managed.
-   [ ] Inventory changes are tracked and cannot create negative stock.
-   [ ] Orders can be searched, viewed, and updated.
-   [ ] Customers can be viewed without exposing authentication secrets.
-   [ ] Promotions work if included.
-   [ ] Homepage content and store settings can be changed.
-   [ ] Reports and exports work where included.

## Engineering

-   [ ] Database schema and migrations are included.
-   [ ] Seed data is available.
-   [ ] Server-side validation is implemented.
-   [ ] Important operations have error handling.
-   [ ] Secrets are not exposed in client code.
-   [ ] Images are optimized.
-   [ ] Mobile and desktop layouts are tested.
-   [ ] Reduced-motion preferences are respected.
-   [ ] No important button is decorative or non-functional.
-   [ ] No fake checkout, fake analytics, or misleading success states
    remain.

------------------------------------------------------------------------

# 13. Recommended implementation order

Build in complete, testable phases rather than creating every screen as
a disconnected mockup.

### Phase 1 --- Foundation and brand system

-   Inspect the existing repository before changing it.
-   Establish design tokens, typography, textures, shared components,
    and responsive layout.
-   Add the official logo and reusable brand illustrations.
-   Set up database, migrations, authentication foundation, and seed
    data.

### Phase 2 --- Storefront catalogue

-   Home page.
-   Shop and category pages.
-   Search, filters, sorting.
-   Product detail pages.
-   Product image handling.

### Phase 3 --- Shopping flow

-   Cart.
-   Stock validation.
-   Checkout.
-   Order creation.
-   Order confirmation.
-   Customer order tracking.

### Phase 4 --- Admin operations

-   Admin authentication and permissions.
-   Dashboard.
-   Product and category management.
-   Inventory.
-   Order management.
-   Customer management.

### Phase 5 --- Content and business settings

-   Homepage editor.
-   Collections.
-   Promotions.
-   Shipping and payment configuration.
-   Reports and exports.

### Phase 6 --- Polish and quality assurance

-   Complete animations and micro-interactions.
-   Responsive refinements.
-   Accessibility and reduced-motion checks.
-   Performance and SEO.
-   Test the full customer-to-admin order lifecycle.

------------------------------------------------------------------------

# 14. Final direction to the implementing agent

Treat this document and the supplied `logo.webp` as the project's
primary design and product requirements.

Before coding:

1.  Inspect the existing repository, framework, dependencies, and
    current implementation.
2.  Identify what already works and preserve it where possible.
3.  Plan the data model and customer-to-admin workflows.
4.  Build the shared visual system before styling individual pages.
5.  Implement real end-to-end functionality, not just attractive
    screens.

**The most important design requirement:** the customer storefront must
feel like the logo has come to life. Use the same rough paper collage,
chalk lettering, graffiti marks, mustard-yellow highlights, crown,
globe, hand-drawn arrows, and imperfect handmade details throughout the
experience.

**The most important functional requirement:** every product, stock
quantity, cart item, checkout, and order must be connected to the same
reliable data source. An order placed by a customer must immediately
become visible in the admin dashboard, with correct stock and order
status handling.

The result should be a memorable, animated, polished thrift e-commerce
brand with a genuinely usable shopping experience and a complete
operational admin interface.
