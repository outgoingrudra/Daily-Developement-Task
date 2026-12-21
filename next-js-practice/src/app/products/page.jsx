"use client"
import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Star,
  Check,
  Minus,
  Plus,
  Heart,
  ChevronRight,
  Sparkles,
  Sun,
  Sliders,
  Zap,
  Clock,
  ShieldCheck,
  Truck,
  RotateCcw,
  Package,
  MessageSquare,
  Cpu,
} from 'lucide-react';

// Product gallery images
const PRODUCT_IMAGES = [
  {
    id: 'img-1',
    url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Lumina Desk Lamp Pro main studio profile',
  },
  {
    id: 'img-2',
    url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80',
    alt: 'Lumina Desk Lamp Pro warm ambient glow on desk',
  },
  {
    id: 'img-3',
    url: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Close-up of machined aluminum hinge and finish',
  },
  {
    id: 'img-4',
    url: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1000&q=80',
    alt: 'Lumina Desk Lamp Pro in a modern workspace setup',
  },
];

// Color variants requested: Matte Slate, Warm Brass, Glacier White
const COLOR_VARIANTS = [
  {
    id: 'matte-slate',
    name: 'Matte Slate',
    swatch: 'bg-slate-800',
    ring: 'ring-slate-800',
    checkColor: 'text-white',
  },
  {
    id: 'warm-brass',
    name: 'Warm Brass',
    swatch: 'bg-amber-600',
    ring: 'ring-amber-600',
    checkColor: 'text-white',
  },
  {
    id: 'glacier-white',
    name: 'Glacier White',
    swatch: 'bg-slate-100 border border-slate-300',
    ring: 'ring-slate-400',
    checkColor: 'text-slate-900',
  },
];

// Key features grid items
const KEY_FEATURES = [
  {
    icon: Sun,
    title: 'Auto-Dimming Ambient Sensor',
    description:
      'Continuously monitors room brightness and adjusts output in real time to prevent eye strain.',
  },
  {
    icon: Sliders,
    title: 'Stepless Color Temp (2700K–6500K)',
    description:
      'Glide seamlessly from cozy warm amber for late-night reading to crisp daylight for focused work.',
  },
  {
    icon: Zap,
    title: 'Integrated USB-C Fast Charging',
    description:
      'Deliver up to 30W of Power Delivery directly from the weighted base to charge your phone or tablet.',
  },
  {
    icon: Clock,
    title: '50,000-Hour LED Lifespan',
    description:
      'Engineered with studio-grade CRI 97+ LEDs rated for over 17 years of everyday desk use.',
  },
];

// Technical specifications table data
const TECH_SPECS = [
  { label: 'Model', value: 'Lumina Desk Lamp Pro (Gen 2)' },
  { label: 'Luminous Flux', value: '1,200 Lumens (Max)' },
  { label: 'Color Rendering Index', value: 'CRI 97+ (True-Tone)' },
  { label: 'Color Temperature', value: '2700K – 6500K (Stepless)' },
  { label: 'Materials', value: 'CNC Anodized 6061 Aluminum & Weighted Steel Base' },
  { label: 'USB-C Output', value: '30W PD Fast Charging Port' },
  { label: 'Dimensions', value: '480mm (H) × 420mm (Reach) × 160mm (Base Ø)' },
  { label: 'Weight', value: '2.1 kg (4.6 lbs)' },
  { label: 'LED Lifespan', value: '50,000 Hours' },
  { label: 'Warranty', value: '3-Year Limited Hardware Warranty' },
];

// What's in the box items
const BOX_CONTENTS = [
  { item: 'Lumina Desk Lamp Pro', qty: '1×', detail: 'Selected anodized finish' },
  { item: 'Weighted Non-Slip Base', qty: '1×', detail: 'Integrated USB-C PD hub' },
  { item: 'Braided USB-C Power Cable', qty: '1×', detail: '2.0 meter color-matched' },
  { item: '45W Compact Wall Adapter', qty: '1×', detail: 'Universal 100–240V input' },
  { item: 'Quick Start & Calibration Guide', qty: '1×', detail: 'Printed on recycled stock' },
  { item: 'Hex Calibration Tool', qty: '1×', detail: 'For adjusting hinge tension' },
];

// Customer reviews
const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Rohan Kulkarni',
    role: 'Product Designer',
    date: 'November 14, 2026',
    rating: 5,
    title: 'Finally a desk lamp that actually disappears into my setup',
    body: 'The Matte Slate finish matches my monitor arm seamlessly. I keep the auto-dimming sensor on all day and completely forget about adjusting brightness.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Maya Lin',
    role: 'Software Engineer',
    date: 'October 28, 2026',
    rating: 5,
    title: 'Warm Brass looks even better in person',
    body: 'Zero flicker on camera during late-night calls, and the built-in USB-C port cleared an extra cable off my desk. Worth every penny.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Daniel Park',
    role: 'Architect',
    date: 'October 9, 2026',
    rating: 4,
    title: 'Incredibly crisp CRI 97+ light',
    body: 'Colors on physical swatches look accurate even at night. Wish the cable were half a meter longer for standing desks, otherwise flawless.',
    verified: true,
  },
];

export default function App() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_VARIANTS[0]);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('specs');
  const [toast, setToast] = useState(null);

  // Auto-hide toast notification
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleQuantity = (delta) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    setToast(
      `Added ${quantity} × Lumina Desk Lamp Pro (${selectedColor.name}) to cart`
    );
  };

  const handleWishlistToggle = () => {
    const next = !isWishlisted;
    setIsWishlisted(next);
    setToast(
      next ? 'Saved Lumina Desk Lamp Pro to wishlist' : 'Removed from wishlist'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition group-hover:bg-indigo-700">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Lumina<span className="text-indigo-600">.</span>
            </span>
          </a>

          {/* Breadcrumbs in Nav */}
          <nav
            aria-label="Breadcrumb"
            className="hidden md:flex items-center gap-2 text-sm text-slate-500"
          >
            <a href="#top" className="transition hover:text-slate-900">
              Home
            </a>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <a href="#top" className="transition hover:text-slate-900">
              Lighting
            </a>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="font-medium text-slate-900">Desk Lamp Pro</span>
          </nav>

          {/* Live Shopping Cart Button */}
          <button
            onClick={() =>
              setToast(
                cartCount > 0
                  ? `You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart`
                  : 'Your shopping cart is empty'
              )
            }
            aria-label="Shopping cart"
            className="relative flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-95 shrink-0"
          >
            <ShoppingBag className="h-4 w-4 text-slate-700" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold transition ${
                cartCount > 0
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>

        {/* Mobile Breadcrumbs */}
        <div className="flex md:hidden items-center gap-1.5 border-t border-slate-100 bg-slate-50/70 px-6 py-2 text-xs text-slate-500">
          <a href="#top" className="hover:text-slate-900">Home</a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <a href="#top" className="hover:text-slate-900">Lighting</a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-medium text-slate-900">Desk Lamp Pro</span>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 md:py-14">
        {/* Product Hero Section */}
        <section className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Interactive Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm aspect-[4/3]">
              <img
                src={PRODUCT_IMAGES[selectedImage].url}
                alt={PRODUCT_IMAGES[selectedImage].alt}
                className="h-full w-full object-cover transition duration-500"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur">
                New · Gen 2
              </span>
            </div>

            {/* Thumbnail Selector */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {PRODUCT_IMAGES.map((img, idx) => {
                const isActive = idx === selectedImage;
                return (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`group overflow-hidden rounded-xl border-2 bg-white transition aspect-[4/3] ${
                      isActive
                        ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Info & Interactive Controls */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Studio Lighting
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  In Stock
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                Lumina Desk Lamp Pro
              </h1>

              {/* Star Rating */}
              <div className="mt-2.5 flex items-center gap-2.5">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-900">4.9/5</span>
                <span className="text-sm text-slate-500">(128 reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-slate-900">$189.00</span>
                <span className="text-base text-slate-400 line-through">$229.00</span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                  Save $40
                </span>
              </div>

              {/* Short Description */}
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Precision-machined aluminum lighting built for focus and comfort.
                Featuring an adaptive ambient sensor, stepless color temperature control,
                and an integrated 30W USB-C charging hub.
              </p>

              <hr className="my-6 border-slate-100" />

              {/* Color Variant Selector */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-900">Color</span>
                  <span className="text-slate-500">{selectedColor.name}</span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {COLOR_VARIANTS.map((color) => {
                    const isSelected = selectedColor.id === color.id;
                    return (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color)}
                        aria-label={`Select ${color.name}`}
                        className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                          isSelected
                            ? `border-white ring-2 ${color.ring}`
                            : 'border-transparent hover:scale-105'
                        }`}
                      >
                        <span className={`h-8 w-8 rounded-full shadow-inner ${color.swatch}`} />
                        {isSelected && (
                          <Check className={`absolute h-4 w-4 ${color.checkColor}`} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="mt-6">
                <span className="text-sm font-semibold text-slate-900">Quantity</span>
                <div className="mt-2.5 inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                  <button
                    onClick={() => handleQuantity(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantity(1)}
                    disabled={quantity >= 10}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart · ${(189 * quantity).toFixed(2)}
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition active:scale-[0.99] ${
                    isWishlisted
                      ? 'border-rose-200 bg-rose-50 text-rose-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 transition ${
                      isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-500'
                    }`}
                  />
                  {isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </button>
              </div>

              {/* Trust Strip */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5 text-center text-xs text-slate-500">
                <div className="flex flex-col items-center gap-1.5">
                  <Truck className="h-4 w-4 text-indigo-600" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-indigo-600" />
                  <span>3-Yr Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <RotateCcw className="h-4 w-4 text-indigo-600" />
                  <span>30-Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Grid */}
        <section className="mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-semibold text-indigo-700">
              Engineered for Focus
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Thoughtful details in every angle
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-indigo-200"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Tabs Section */}
        <section className="mt-20 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          {/* Tab Buttons */}
          <div className="flex flex-wrap border-b border-slate-200 bg-slate-50/70 px-4 pt-3 sm:px-6">
            <button
              onClick={() => setActiveTab('specs')}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'specs'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Cpu className="h-4 w-4" />
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('box')}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'box'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Package className="h-4 w-4" />
              What's in the Box
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'reviews'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Customer Reviews (128)
            </button>
          </div>

          {/* Tab Panels */}
          <div className="p-6 sm:p-8">
            {activeTab === 'specs' && (
              <div className="grid gap-x-10 sm:grid-cols-2">
                {TECH_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 py-3.5 text-sm"
                  >
                    <span className="font-medium text-slate-500">{spec.label}</span>
                    <span className="text-right font-semibold text-slate-900">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'box' && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {BOX_CONTENTS.map((entry) => (
                  <div
                    key={entry.item}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                      {entry.qty}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {entry.item}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {entry.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-50 p-5 border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-extrabold text-slate-900">4.9</div>
                    <div>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        Based on 128 verified customer reviews
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setToast('Review submission opens in demo mode')}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Write a Review
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {CUSTOMER_REVIEWS.map((review) => (
                    <div
                      key={review.id}
                      className="flex flex-col rounded-xl border border-slate-200/80 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">{review.date}</span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-slate-900">
                        {review.title}
                      </h4>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {review.body}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                        <div>
                          <div className="text-xs font-semibold text-slate-900">
                            {review.author}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {review.role}
                          </div>
                        </div>
                        {review.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <Check className="h-3 w-3" /> Verified
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer matching slate-900 / indigo-600 design system */}
      <footer className="mt-20 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-lg font-bold tracking-tight text-white">
                  Lumina Studio
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Designing calm, tactile hardware and digital tools that feel human.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
              <a href="#top" className="transition hover:text-white">About</a>
              <a href="#top" className="transition hover:text-white">Lighting</a>
              <a href="#top" className="transition hover:text-white">Support</a>
              <a href="#top" className="transition hover:text-white">Warranty</a>
              <a href="#top" className="transition hover:text-white">Privacy</a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 Lumina Studio. All rights reserved.</p>
            <p>Crafted with precision lighting & Tailwind CSS.</p>
          </div>
        </div>
      </footer>

      {/* Subtle Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl ring-1 ring-white/10"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}