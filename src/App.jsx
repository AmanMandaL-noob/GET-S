import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PolicyPages from './PolicyPages';

const policyLinks = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Shipping Policy', path: '/shipping-policy' },
  { label: 'Return Policy', path: '/return-policy' },
  { label: 'Refund & Cancellation', path: '/refund-cancellation-policy' },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <nav className="fixed top-0 w-full z-50 border-b border-slate-200/80 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-container items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Get-S
          </Link>
          <button className="rounded-3xl bg-gradient-to-r from-primary to-secondary px-6 py-2 font-medium text-white transition-all hover:shadow-lg hover:shadow-primary/30">
            Download
          </button>
        </div>
      </nav>

      <section className="px-6 pb-20 pt-32">
        <div className="mx-auto max-w-container">
          <div className="grid grid-cols-12 items-center gap-8">
            <div className="col-span-12 md:col-span-6">
              <h1 className="mb-6 text-5xl font-semibold leading-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Everything you need, <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">right here</span>
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-600">
                Buy and sell anything from electronics and vehicles to property and services in one trusted marketplace—designed to feel clear, premium, and effortless.
              </p>
              <button className="rounded-3xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-lg font-semibold text-white transition-all hover:shadow-2xl hover:shadow-primary/25">
                Start Browsing
              </button>
            </div>
            <div className="col-span-12 md:col-span-6">
              <div className="glass flex h-96 items-center justify-center rounded-[28px] p-8">
                <div className="text-center">
                  <div className="mb-4 text-6xl">📦</div>
                  <p className="text-slate-600">Premium marketplace experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/70 px-6 py-20">
        <div className="mx-auto max-w-container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-semibold text-slate-900 sm:text-5xl">Featured Listings</h2>
            <p className="text-lg text-slate-600">Thousands of verified sellers, millions of items, one calm buying experience.</p>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {[
              { title: 'MacBook Pro 16"', price: '$1,899', badge: 'Verified', icon: '📱', accent: 'from-blue-600 to-blue-400' },
              { title: 'Tesla Model 3', price: '$35,900', badge: 'Certified', icon: '🚗', accent: 'from-cyan-600 to-cyan-400' },
              { title: 'Downtown Loft', price: '$425K', badge: 'Featured', icon: '🏠', accent: 'from-violet-600 to-purple-400' },
              { title: 'Web Development', price: '$75/hr', badge: 'Top Rated', icon: '🔧', accent: 'from-amber-600 to-orange-400' },
            ].map((item) => (
              <div key={item.title} className="col-span-12 sm:col-span-6 lg:col-span-3">
                <div className="glass overflow-hidden rounded-[24px] transition-all hover:border-primary/40 hover:shadow-xl">
                  <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${item.accent} text-5xl`}>
                    {item.icon}
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mb-4 text-sm text-slate-500">Real listing with immediate pickup or delivery options.</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-primary">{item.price}</span>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{item.badge}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="rounded-3xl border border-slate-300 px-8 py-4 font-semibold text-slate-700 transition-all hover:border-primary hover:text-primary">
              Explore All Listings
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-container">
          <h2 className="mb-4 text-center text-4xl font-semibold text-slate-900 sm:text-5xl">Shop by Category</h2>
          <p className="mb-16 text-center text-lg text-slate-600">Find what you are looking for in seconds.</p>

          <div className="grid grid-cols-12 gap-4">
            {['Electronics', 'Vehicles', 'Property', 'Services', 'Fashion', 'Books', 'Sports', 'Home & Garden'].map((cat, idx) => (
              <div key={cat} className="col-span-12 sm:col-span-6 lg:col-span-3">
                <div className="glass rounded-[24px] p-8 text-center transition-all hover:border-primary/30 hover:shadow-lg">
                  <div className="mb-4 text-5xl">{['💻', '🚗', '🏠', '🔧', '👗', '📚', '⚽', '🌱'][idx]}</div>
                  <h3 className="text-lg font-semibold text-slate-900">{cat}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100/70 px-6 py-20">
        <div className="mx-auto max-w-container">
          <h2 className="mb-4 text-center text-4xl font-semibold text-slate-900 sm:text-5xl">Why Choose Get-S?</h2>
          <p className="mb-16 text-center text-lg text-slate-600">The smarter way to buy and sell.</p>

          <div className="grid grid-cols-12 gap-8">
            {[
              ['Verified Sellers', 'Every seller is verified, and ratings come from real customers.'],
              ['Buyer Protection', 'Secure payments and escrow keep your purchase safer from start to finish.'],
              ['Instant Transactions', 'Direct payments and quick messaging keep momentum high and friction low.'],
              ['Global Reach', 'Explore trusted listings across cities and countries with local support.'],
            ].map(([title, desc]) => (
              <div key={title} className="col-span-12 md:col-span-6">
                <div className="glass rounded-[24px] p-8">
                  <div className="mb-4 text-4xl">✓</div>
                  <h3 className="mb-3 text-2xl font-semibold text-slate-900">{title}</h3>
                  <p className="leading-8 text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-container">
          <h2 className="mb-4 text-center text-4xl font-semibold text-slate-900 sm:text-5xl">How It Works</h2>
          <p className="mb-16 text-center text-lg text-slate-600">Four simple steps to your next purchase.</p>

          <div className="grid grid-cols-12 gap-8">
            {[
              ['1', 'Sign Up', 'Create your free account in seconds.'],
              ['2', 'Browse & Search', 'Filter by category, price, and location.'],
              ['3', 'Secure Payment', 'Pay through the platform and hold your purchase safely.'],
              ['4', 'Confirm & Rate', 'Receive your item, confirm, and leave a review.'],
            ].map(([step, title, desc], idx) => (
              <div key={title} className="col-span-12 md:col-span-6 lg:col-span-3">
                <div className="glass rounded-[24px] p-8 text-center">
                  <div className="mb-4 text-5xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{step}</div>
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100/70 px-6 py-20">
        <div className="mx-auto max-w-container">
          <h2 className="mb-4 text-center text-4xl font-semibold text-slate-900 sm:text-5xl">Trust & Safety</h2>
          <p className="mb-16 text-center text-lg text-slate-600">Your security is our priority.</p>

          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-6">
              <div className="glass rounded-[24px] p-10">
                <h3 className="mb-6 text-2xl font-semibold text-slate-900">Buyer Protection</h3>
                <ul className="space-y-4 text-slate-600">
                  <li>• Encrypted conversations and secure payment handling</li>
                  <li>• Buyer guarantee and dispute support within 48 hours</li>
                  <li>• Verified seller history and transparent reviews</li>
                </ul>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="glass rounded-[24px] p-10">
                <h3 className="mb-6 text-2xl font-semibold text-slate-900">Seller Protection</h3>
                <ul className="space-y-4 text-slate-600">
                  <li>• Identity checks and transaction monitoring</li>
                  <li>• Clear communication history for every order</li>
                  <li>• Chargeback prevention and fraud detection</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-container">
          <div className="glass rounded-[28px] p-10 text-center sm:p-16">
            <h2 className="mb-4 text-4xl font-semibold text-slate-900 sm:text-5xl">Download the Get-S App</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-slate-600">
              Browse listings, manage conversations, and complete transactions anywhere you are.
            </p>
            <div className="flex flex-col justify-center gap-6 sm:flex-row">
              <button className="rounded-[24px] border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition-all hover:border-primary hover:text-primary">
                Download on App Store
              </button>
              <button className="rounded-[24px] border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition-all hover:border-primary hover:text-primary">
                Get it on Google Play
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-20 border-t border-slate-200 bg-white/70 px-6 py-16">
        <div className="mx-auto max-w-container">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-4">
              <div className="mb-4 text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Get-S</div>
              <p className="mb-6 max-w-sm text-slate-600">The peer-to-peer marketplace for everything.</p>
              <div className="flex gap-3">
                {['f', '𝕏', 'in'].map((item) => (
                  <a key={item} href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 transition-all hover:border-primary hover:text-primary">{item}</a>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-4 lg:col-span-2">
              <h3 className="mb-4 font-semibold text-slate-900">Browse</h3>
              <ul className="space-y-3 text-slate-600">
                <li>Electronics</li>
                <li>Vehicles</li>
                <li>Property</li>
                <li>Services</li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-4 lg:col-span-3">
              <h3 className="mb-4 font-semibold text-slate-900">Support</h3>
              <ul className="space-y-3 text-slate-600">
                <li>Help Center</li>
                <li>Safety Tips</li>
                <li>Contact Us</li>
                <li>Report Abuse</li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-4 lg:col-span-3">
              <h3 className="mb-4 font-semibold text-slate-900">Legal</h3>
              <ul className="space-y-3 text-slate-600">
                {policyLinks.map((link) => (
                  <li key={link.path}><Link to={link.path} className="transition-colors hover:text-primary">{link.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PolicyPages slug="privacy-policy" />} />
        <Route path="/shipping-policy" element={<PolicyPages slug="shipping-policy" />} />
        <Route path="/return-policy" element={<PolicyPages slug="return-policy" />} />
        <Route path="/refund-cancellation-policy" element={<PolicyPages slug="refund-cancellation-policy" />} />
      </Routes>
    </Router>
  );
}
