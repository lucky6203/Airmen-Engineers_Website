'use client';

// ============================================
// Airmen Engineers — Kaeser Kompressoren Interactive Showcase
// Updated: 3 Main Product Categories with Sub-Products
// ============================================

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  Wrench,
  Gauge,
  FileDown,
  ArrowRight,
  Layers,
  Flame,
  Wind,
  Cpu,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Droplets,
  Settings,
  Box,
  Factory,
} from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { Product, Brand } from '@/types';
import { COMPACT_11_CARDS } from '@/components/products/KaeserCompactClient';
import { MID_SIZED_7_CARDS } from '@/components/products/KaeserMidSizedClient';
import { LARGE_6_CARDS } from '@/components/products/KaeserLargeClient';

interface KaeserClientProps {
  products: Product[];
  brand: Brand;
}

// ── Sub-products for each category ──────────
const COMPACT_SUB_PRODUCTS = [
  {
    series: 'SXC Series',
    subtitle: 'All-in-One Compact Stations',
    power: '2.2 – 5.5 kW',
    flowRate: '0.26 – 0.80 m³/min',
    pressure: 'Up to 8 / 11 / 15 bar',
    highlight: 'Ultra-compact: Compressor + dryer + receiver in just 0.62 m² footprint',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
  {
    series: 'SX Series',
    subtitle: 'Compact Standalone',
    power: '2.2 – 5.5 kW',
    flowRate: '0.26 – 0.80 m³/min',
    pressure: '7.5 / 10 / 15 bar',
    highlight: 'Base standalone compact series with optional T (dryer) configurations',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
  {
    series: 'SM Series',
    subtitle: 'Mid-Compact Output',
    power: '5.5 – 9 kW',
    flowRate: '0.50 – 1.50 m³/min',
    pressure: '8 / 11 / 15 bar',
    highlight: 'Higher flow rates while maintaining a small physical footprint',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
  {
    series: 'SK Series',
    subtitle: 'Continuous Duty Compact',
    power: '11 – 15 kW',
    flowRate: '1.00 – 2.70 m³/min',
    pressure: '8 / 11 / 15 bar',
    highlight: 'Mid-range compact with IE3 motors, also available as SK Aircenter with 350L receiver',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
  {
    series: 'ASK Series',
    subtitle: 'High-Capacity Compact',
    power: '15 – 22 kW',
    flowRate: '1.93 – 4.45 m³/min',
    pressure: '6 / 7.5 / 10 / 11 / 15 bar',
    highlight: 'Highest capacity compact tier with ASK 28 (15 kW), ASK 34 (18.5 kW), ASK 40 (22 kW)',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
  {
    series: 'AIRCENTER',
    subtitle: 'Complete Air Station',
    power: '2.2 – 15 kW',
    flowRate: '0.26 – 2.70 m³/min',
    pressure: '8 / 11 / 15 bar',
    highlight: 'All-in-one: Compressor + refrigeration dryer + air receiver in a single station (~1 m²)',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw',
  },
];

const MID_SUB_PRODUCTS = [
  {
    series: 'ASD Series',
    subtitle: 'Compact Industrial',
    power: '18.5 – 30 kW',
    flowRate: 'Up to 5.30 m³/min',
    pressure: '7.5 / 8.5 / 10 / 13 / 15 bar',
    highlight: 'Compact high-efficiency workhorses with 1:1 direct drive and IE4 motors',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
  },
  {
    series: 'BSD Series',
    subtitle: 'Mid-Industrial Workhorse',
    power: '37 – 45 kW',
    flowRate: 'Up to 8.00 m³/min',
    pressure: '7.5 / 8.5 / 10 / 13 / 15 bar',
    highlight: 'Bridges mid and heavy-duty requirements with higher free air delivery',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
  },
  {
    series: 'CSD Series',
    subtitle: 'High-Output Industrial',
    power: '55 – 90 kW',
    flowRate: 'Up to 16.00 m³/min',
    pressure: '7.5 / 8.5 / 10 / 13 / 15 bar',
    highlight: 'High-end mid-range with optimized inlet valves, larger intake filters',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
  },
  {
    series: 'CSDX Series',
    subtitle: 'Next-Gen Premium',
    power: '75 – 110 kW',
    flowRate: 'Up to 19.00 m³/min',
    pressure: '7.5 / 8.5 / 10 / 13 / 15 bar',
    highlight: 'Next-generation integrated motor-gear-airend package with multi-pressure variants',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
  },
];

const LARGE_SUB_PRODUCTS = [
  {
    series: 'DSD Series',
    subtitle: 'Standard Large',
    power: '75 – 132 kW',
    flowRate: '13.06 – 25.15 m³/min',
    pressure: '7.5 / 8.5 / 10 / 12 / 13 / 15 bar',
    highlight: 'DSD 145, 175, 205, 240 — with T (dryer), SFC (variable speed) & T SFC options',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/',
  },
  {
    series: 'DSDX Series',
    subtitle: 'Extended Large',
    power: '132 – 160 kW',
    flowRate: '25.15 – 30.20 m³/min',
    pressure: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    highlight: 'DSDX 245 (132 kW) & DSDX 305 (160 kW) — extended power range beyond DSD',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/',
  },
  {
    series: 'ESD Series',
    subtitle: 'Heavy Industrial',
    power: '200 – 250 kW',
    flowRate: '36.20 – 47.20 m³/min',
    pressure: '5.5 / 7.5 / 10 / 15 bar',
    highlight: 'ESD 352/375 (200 kW) & ESD 442/445 (250 kW) — high-volume industrial output',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/',
  },
  {
    series: 'FSD Series',
    subtitle: 'Ultra-High Output',
    power: '250 – 315 kW',
    flowRate: '48.20 – 58.40 m³/min',
    pressure: '5.5 / 7.5 / 10 / 15 bar',
    highlight: 'FSD 475 (250 kW) & FSD 575 (315 kW) — massive flow for heavy manufacturing',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/',
  },
  {
    series: 'HSD Series',
    subtitle: 'Dual-System Flagship',
    power: '360 – 500 kW',
    flowRate: '66.40 – 84.40 m³/min',
    pressure: '5.5 / 7.5 / 10 / 15 bar',
    highlight: 'Two independent compressors in one housing — HSD 662, 722, 782, 842',
    link: 'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/',
  },
];

const SUB_PRODUCTS_MAP: Record<string, typeof COMPACT_SUB_PRODUCTS> = {
  'kaeser-compact-compressors': COMPACT_SUB_PRODUCTS,
  'kaeser-mid-compressors': MID_SUB_PRODUCTS,
  'kaeser-large-compressors': LARGE_SUB_PRODUCTS,
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'kaeser-compact-compressors': <Box className="w-6 h-6" />,
  'kaeser-mid-compressors': <Settings className="w-6 h-6" />,
  'kaeser-large-compressors': <Factory className="w-6 h-6" />,
};

export default function KaeserClient({ products, brand }: KaeserClientProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Section ────────────────────────── */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20 border-b border-stone-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.06),transparent_60%)] pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-900 tracking-tight leading-tight mb-6">
                Kaeser{' '}
                <span className="text-amber-500">
                  Rotary Screw Compressors
                </span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                From compact 2.2 kW workshop units to massive 515 kW industrial powerhouses —
                KAESER delivers world-class German engineering with the renowned{' '}
                <strong className="text-slate-900">SIGMA PROFILE</strong> technology,
                IE4/IE5 motors, and up to 96% heat recovery.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
                <Button href="/contact" size="lg" showArrow id="kaeser-enquire-hero" className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold shadow-md w-full sm:w-auto justify-center text-center">
                  Request Equipment Quote
                </Button>

                <a
                  href="/brochures/kaeser-dsd-series.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-stone-50 text-slate-800 font-semibold rounded-xl border border-stone-300 transition-all duration-300 text-sm shadow-xs group w-full sm:w-auto"
                  id="kaeser-download-catalogue"
                >
                  <FileDown className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
                  <span>Download Brochure (PDF)</span>
                </a>

                {brand.website && (
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-amber-600 transition-colors py-2 px-3"
                  >
                    <span>Visit Kaeser Global</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-xl overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-bl-full blur-2xl pointer-events-none" />

                {/* Kaeser Logo Header */}
                <div className="bg-stone-50 rounded-2xl p-6 flex items-center justify-center mb-6 border border-stone-200/80">
                  <img
                    src="/images/logos/logo-kaeser.svg"
                    alt="Kaeser Kompressoren Logo"
                    className="max-h-20 w-auto object-contain"
                  />
                </div>

                {/* Key Spec Badges */}
                <div className="grid grid-cols-2 gap-3 mb-6 text-center sm:text-left">
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5">
                    <span className="text-xs text-slate-500 block">Power Range</span>
                    <span className="text-lg font-bold text-slate-900 font-heading">2.2 – 515 kW</span>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5">
                    <span className="text-xs text-slate-500 block">Flow Rate (FAD)</span>
                    <span className="text-lg font-bold text-amber-600 font-heading">0.26 – 84.4 m³/min</span>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5">
                    <span className="text-xs text-slate-500 block">Working Pressure</span>
                    <span className="text-lg font-bold text-slate-900 font-heading">5.5 – 15 bar</span>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5">
                    <span className="text-xs text-slate-500 block">Heat Recovery</span>
                    <span className="text-lg font-bold text-amber-600 font-heading">Up to 96%</span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 bg-stone-50 p-3 rounded-xl border border-stone-200">
                  <span>Authorized Sales, OEM Spares &amp; Preventive Maintenance Partner across India.</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 4 Pillars ────────────── */}
      <section className="py-12 bg-white border-b border-gray-200">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 border border-gold/20">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-base mb-1">
                  SIGMA PROFILE Rotors
                </h4>
                <p className="text-xs text-slate-custom leading-relaxed">
                  Delivering up to 15% more compressed air per kW power input with flow-optimized German profile rotors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 border border-gold/20">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-base mb-1">
                  1:1 Direct Drive &amp; IE4/IE5
                </h4>
                <p className="text-xs text-slate-custom leading-relaxed">
                  Zero drive transmission losses. IE4 Super Premium &amp; IE5 Synchronous Reluctance motors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 border border-gold/20">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-base mb-1">
                  SIGMA CONTROL 2
                </h4>
                <p className="text-xs text-slate-custom leading-relaxed">
                  Intelligent touchscreen controller with Ethernet, RFID access, and IIoT/Industry 4.0 connectivity.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 border border-gold/20">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-base mb-1">
                  96% Heat Recovery
                </h4>
                <p className="text-xs text-slate-custom leading-relaxed">
                  Reclaims up to 96% of input electrical energy as hot water (up to +70°C) for plant heating or boiler feed.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3 Main Product Category Cards ──────── */}
      <section className="section-padding bg-gray-50" id="compressor-catalog">
        <Container>
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="overline mb-3 block text-gold">COMPLETE RANGE</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-4">
              Kaeser Rotary Screw Compressor Range
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full mb-4" />
            <p className="text-slate-custom text-base leading-relaxed">
              Three comprehensive categories covering every industrial compressed air requirement — from compact workshop units to massive dual-system powerhouses.
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 gap-8">
            {products.map((product) => {
              const subProducts = SUB_PRODUCTS_MAP[product.id] || [];
              const isExpanded = expandedCard === product.id;
              const icon = CATEGORY_ICONS[product.id];

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-gray-200/80 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden group"
                >
                  {/* Category Header */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Left: Image */}
                    <div className="lg:col-span-4 relative bg-gradient-to-b from-gray-100/70 to-white p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-100 min-h-[280px]">
                      <div className="relative w-full h-56 flex items-center justify-center">
                        <img
                          src={product.images[0] || '/images/compressors/kaeser-dsd-main.jpg'}
                          alt={product.name}
                          className="max-h-52 max-w-[90%] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Right: Content */}
                    <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                            {icon}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-heading font-bold text-navy group-hover:text-gold transition-colors">
                            {product.name}
                          </h3>
                        </div>

                        <p className="text-slate-custom text-sm leading-relaxed mb-5">
                          {product.description}
                        </p>

                        {/* Technical Specs Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 mb-5">
                          {product.specifications.map((spec, i) => (
                            <div key={i} className="text-xs">
                              <span className="text-gray-400 block">{spec.label}</span>
                              <span className="font-semibold text-navy font-heading text-sm">
                                {spec.value} {spec.unit || ''}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Key Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
                          {product.features.slice(0, 4).map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Row */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap items-center gap-3">
                          {product.id === 'kaeser-compact-compressors' && (
                            <Link
                              href="/kaeser/compact-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs shadow-sm transition-all"
                            >
                              <span>Detailed Page (11 Models)</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}

                          {product.id === 'kaeser-mid-compressors' && (
                            <Link
                              href="/kaeser/mid-sized-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs shadow-sm transition-all"
                            >
                              <span>Detailed Page (18.5 – 110 kW)</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}

                          {product.id === 'kaeser-large-compressors' && (
                            <Link
                              href="/kaeser/large-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs shadow-sm transition-all"
                            >
                              <span>Detailed Page (75 – 515 kW)</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}

                          <Button
                            href={`/contact?product=${encodeURIComponent(product.name)}`}
                            size="sm"
                            showArrow
                          >
                            Enquire Now
                          </Button>

                          <a
                            href={product.brochureUrl || '/brochures/kaeser-dsd-series.pdf'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors"
                          >
                            <FileDown className="w-4 h-4 text-gold" />
                            <span>Brochure (PDF)</span>
                          </a>
                        </div>

                        {(subProducts.length > 0 || product.id === 'kaeser-compact-compressors' || product.id === 'kaeser-mid-compressors' || product.id === 'kaeser-large-compressors') && (
                          <button
                            onClick={() => toggleCard(product.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-gold/10 text-gold hover:bg-gold/20 transition-all border border-gold/20"
                          >
                            <span>
                              {isExpanded ? 'Hide' : 'View'} All{' '}
                              {product.id === 'kaeser-compact-compressors'
                                ? '11 Models & Stations'
                                : product.id === 'kaeser-mid-compressors'
                                ? '7 Models & Series'
                                : product.id === 'kaeser-large-compressors'
                                ? '6 Models & Series'
                                : `${subProducts.length} Series`}
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Sub-Products Grid */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-gray-50/80 p-6 sm:p-8">
                      {product.id === 'kaeser-compact-compressors' ? (
                        /* ── 11 Cards in Exact Image 2 Style ── */
                        <div className="space-y-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                            <div>
                              <span className="text-xs uppercase tracking-wider font-extrabold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                                KAESER COMPACT PORTFOLIO
                              </span>
                              <h4 className="font-heading font-extrabold text-navy text-lg sm:text-xl mt-1">
                                Pure efficiency with minimal space requirement (All 11 Configurations)
                              </h4>
                            </div>
                            <Link
                              href="/kaeser/compact-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-navy px-3 py-1.5 rounded-lg bg-white border border-gray-200 shadow-xs transition-colors"
                            >
                              <span>Open Full Dedicated Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          <div className="space-y-5">
                            {COMPACT_11_CARDS.map((card, idx) => (
                              <div
                                key={card.id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-xs hover:shadow-md transition-shadow group/card"
                              >
                                {/* Left: Grey Background Stage with Image & Title */}
                                <div className="md:w-[42%] lg:w-[40%] bg-[#efefef] p-6 sm:p-7 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-200">
                                  <h5 className="font-heading font-bold text-slate-900 text-base sm:text-lg underline decoration-slate-400 underline-offset-4 hover:text-amber-600 transition-colors mb-1">
                                    <Link href={card.internalLink || '/contact'}>{card.title}</Link>
                                  </h5>

                                  {card.subtitle && (
                                    <span className="text-xs font-semibold text-slate-500 block mb-3">
                                      {card.subtitle}
                                    </span>
                                  )}

                                  <div className="my-auto py-3 flex items-center justify-center min-h-[170px]">
                                    <img
                                      src={card.image}
                                      alt={card.title}
                                      className="max-h-44 sm:max-h-52 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover/card:scale-105"
                                      loading="lazy"
                                    />
                                  </div>

                                  {/* Arrow pointer on desktop */}
                                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-10 w-0 h-0 border-y-[10px] border-y-transparent border-l-[12px] border-l-[#efefef]" />
                                </div>

                                {/* Right: White Content Area */}
                                <div className="md:w-[58%] lg:w-[60%] p-6 sm:p-7 flex flex-col justify-between bg-white">
                                  <div>
                                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-5">
                                      {card.leadText}
                                    </p>

                                    <ul className="space-y-2 mb-6">
                                      {card.bullets.map((bullet, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                                        >
                                          <span className="w-1.5 h-1.5 bg-slate-800 shrink-0 mt-2 rounded-[1px]" />
                                          <span className="leading-relaxed">{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Quick Entry */}
                                  <div className="pt-4 border-t border-slate-100">
                                    <span className="font-bold text-slate-900 text-xs sm:text-sm block mb-1.5">
                                      Quick entry
                                    </span>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                      <Link
                                        href={card.internalLink || `/contact?product=${encodeURIComponent(card.title)}`}
                                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                                      >
                                        <span>{card.quickEntryLabel}</span>
                                        <ChevronRight className="w-4 h-4 text-sky-700" />
                                      </Link>

                                      <div className="flex items-center gap-3">
                                        <Link
                                          href={`/contact?product=${encodeURIComponent('Kaeser ' + card.title)}`}
                                          className="text-[11px] font-bold text-amber-700 hover:text-navy px-2.5 py-1 rounded bg-amber-50 border border-amber-200 transition-colors"
                                        >
                                          Enquire
                                        </Link>
                                        {card.kaeserUrl && (
                                          <a
                                            href={card.kaeserUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-amber-600 transition-colors"
                                          >
                                            <span>Kaeser.com</span>
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : product.id === 'kaeser-mid-compressors' ? (
                        /* ── 7 Mid-Sized Cards in Exact Image 2 Style ── */
                        <div className="space-y-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                            <div>
                              <span className="text-xs uppercase tracking-wider font-extrabold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                                KAESER MID-SIZED PORTFOLIO (18.5 – 110 KW)
                              </span>
                              <h4 className="font-heading font-extrabold text-navy text-lg sm:text-xl mt-1">
                                Explore All 7 Mid-Sized Models &amp; Configurations (ASD • BSD • CSD • CSDX)
                              </h4>
                            </div>
                            <Link
                              href="/kaeser/mid-sized-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-navy px-3 py-1.5 rounded-lg bg-white border border-gray-200 shadow-xs transition-colors"
                            >
                              <span>Open Full Dedicated Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          <div className="space-y-5">
                            {MID_SIZED_7_CARDS.map((card, idx) => (
                              <div
                                key={card.id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-xs hover:shadow-md transition-shadow group/card"
                              >
                                {/* Left: Grey Background Stage with Image & Title */}
                                <div className="md:w-[42%] lg:w-[40%] bg-[#efefef] p-6 sm:p-7 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-200">
                                  <h5 className="font-heading font-bold text-slate-900 text-base sm:text-lg underline decoration-slate-400 underline-offset-4 hover:text-amber-600 transition-colors mb-1">
                                    <Link href={card.internalLink || '/contact'}>{card.title}</Link>
                                  </h5>

                                  {card.subtitle && (
                                    <span className="text-xs font-semibold text-slate-500 block mb-3">
                                      {card.subtitle}
                                    </span>
                                  )}

                                  <div className="my-auto py-3 flex items-center justify-center min-h-[170px]">
                                    <img
                                      src={card.image}
                                      alt={card.title}
                                      className="max-h-44 sm:max-h-52 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover/card:scale-105"
                                      loading="lazy"
                                    />
                                  </div>

                                  {/* Arrow pointer on desktop */}
                                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-10 w-0 h-0 border-y-[10px] border-y-transparent border-l-[12px] border-l-[#efefef]" />
                                </div>

                                {/* Right: White Content Area */}
                                <div className="md:w-[58%] lg:w-[60%] p-6 sm:p-7 flex flex-col justify-between bg-white">
                                  <div>
                                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-5">
                                      {card.leadText}
                                    </p>

                                    <ul className="space-y-2 mb-6">
                                      {card.bullets.map((bullet, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                                        >
                                          <span className="w-1.5 h-1.5 bg-slate-800 shrink-0 mt-2 rounded-[1px]" />
                                          <span className="leading-relaxed">{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Quick Entry */}
                                  <div className="pt-4 border-t border-slate-100">
                                    <span className="font-bold text-slate-900 text-xs sm:text-sm block mb-1.5">
                                      Quick entry
                                    </span>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                      <Link
                                        href={card.internalLink || `/contact?product=${encodeURIComponent(card.title)}`}
                                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                                      >
                                        <span>{card.quickEntryLabel}</span>
                                        <ChevronRight className="w-4 h-4 text-sky-700" />
                                      </Link>

                                      <div className="flex items-center gap-3">
                                        <Link
                                          href={`/contact?product=${encodeURIComponent('Kaeser ' + card.title)}`}
                                          className="text-[11px] font-bold text-amber-700 hover:text-navy px-2.5 py-1 rounded bg-amber-50 border border-amber-200 transition-colors"
                                        >
                                          Enquire
                                        </Link>
                                        {card.kaeserUrl && (
                                          <a
                                            href={card.kaeserUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-amber-600 transition-colors"
                                            title="Inspect on official Kaeser website"
                                          >
                                            <span>Kaeser.com</span>
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : product.id === 'kaeser-large-compressors' ? (
                        /* ── 6 Large Cards in Exact Image 2 Style ── */
                        <div className="space-y-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                            <div>
                              <h4 className="font-heading font-extrabold text-navy text-lg sm:text-xl mt-1">
                                Explore All 6 Large Models &amp; Configurations (DSD • DSDX • ESD • FSD • HSD)
                              </h4>
                            </div>
                            <Link
                              href="/kaeser/large-rotary-screw-compressors"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-navy px-3 py-1.5 rounded-lg bg-white border border-gray-200 shadow-xs transition-colors"
                            >
                              <span>Open Full Dedicated Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          <div className="space-y-5">
                            {LARGE_6_CARDS.map((card) => (
                              <div
                                key={card.id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-xs hover:shadow-md transition-shadow group/card"
                              >
                                {/* Left: Grey Background Stage with Image & Title */}
                                <div className="md:w-[42%] lg:w-[40%] bg-[#efefef] p-6 sm:p-7 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-200">
                                  <h5 className="font-heading font-bold text-slate-900 text-base sm:text-lg underline decoration-slate-400 underline-offset-4 hover:text-amber-600 transition-colors mb-1">
                                    <Link href={card.internalLink || '/contact'}>{card.title}</Link>
                                  </h5>

                                  {card.subtitle && (
                                    <span className="text-xs font-semibold text-slate-500 block mb-3">
                                      {card.subtitle}
                                    </span>
                                  )}

                                  <div className="my-auto py-3 flex items-center justify-center min-h-[170px]">
                                    <img
                                      src={card.image}
                                      alt={card.title}
                                      className="max-h-44 sm:max-h-52 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover/card:scale-105"
                                      loading="lazy"
                                    />
                                  </div>

                                  {/* Arrow pointer on desktop */}
                                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-10 w-0 h-0 border-y-[10px] border-y-transparent border-l-[12px] border-l-[#efefef]" />
                                </div>

                                {/* Right: White Content Area */}
                                <div className="md:w-[58%] lg:w-[60%] p-6 sm:p-7 flex flex-col justify-between bg-white">
                                  <div>
                                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-5">
                                      {card.leadText}
                                    </p>

                                    <ul className="space-y-2 mb-6">
                                      {card.bullets.map((bullet, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                                        >
                                          <span className="w-1.5 h-1.5 bg-slate-800 shrink-0 mt-2 rounded-[1px]" />
                                          <span className="leading-relaxed">{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Quick Entry */}
                                  <div className="pt-4 border-t border-slate-100">
                                    <span className="font-bold text-slate-900 text-xs sm:text-sm block mb-1.5">
                                      Quick entry
                                    </span>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                      <Link
                                        href={card.internalLink || `/contact?product=${encodeURIComponent(card.title)}`}
                                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                                      >
                                        <span>{card.quickEntryLabel}</span>
                                        <ChevronRight className="w-4 h-4 text-sky-700" />
                                      </Link>

                                      <div className="flex items-center gap-3">
                                        <Link
                                          href={`/contact?product=${encodeURIComponent('Kaeser ' + card.title)}`}
                                          className="text-[11px] font-bold text-amber-700 hover:text-navy px-2.5 py-1 rounded bg-amber-50 border border-amber-200 transition-colors"
                                        >
                                          Enquire
                                        </Link>
                                        {card.kaeserUrl && (
                                          <a
                                            href={card.kaeserUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-amber-600 transition-colors"
                                            title="Inspect on official Kaeser website"
                                          >
                                            <span>Kaeser.com</span>
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        /* Other Categories Sub-Products (Large Compressors) */
                        <>
                          <div className="text-xs font-bold uppercase tracking-wider text-navy mb-5 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-gold" />
                            Product Series in this Category
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {subProducts.map((sub, idx) => (
                              <div
                                key={idx}
                                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-gold/30 transition-all duration-300 group/sub"
                              >
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="font-heading font-bold text-navy text-base group-hover/sub:text-gold transition-colors">
                                    {sub.series}
                                  </h4>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                    {sub.subtitle}
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 mb-3">
                                  <div className="text-xs">
                                    <span className="text-gray-400 block">Motor Power</span>
                                    <span className="font-semibold text-navy">{sub.power}</span>
                                  </div>
                                  <div className="text-xs">
                                    <span className="text-gray-400 block">Flow Rate</span>
                                    <span className="font-semibold text-navy">{sub.flowRate}</span>
                                  </div>
                                  <div className="text-xs col-span-2">
                                    <span className="text-gray-400 block">Pressure</span>
                                    <span className="font-semibold text-navy">{sub.pressure}</span>
                                  </div>
                                </div>

                                <p className="text-xs text-slate-500 leading-relaxed mb-3 min-h-[36px]">
                                  {sub.highlight}
                                </p>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                  <Link
                                    href={`/contact?product=${encodeURIComponent('Kaeser ' + sub.series)}`}
                                    className="inline-flex items-center text-xs font-semibold text-gold hover:text-navy transition-colors"
                                  >
                                    Enquire <ChevronRight className="w-3 h-3 ml-0.5" />
                                  </Link>
                                  <a
                                    href={sub.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[10px] text-slate-400 hover:text-amber-600 transition-colors"
                                  >
                                    <span>Kaeser.com</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── PDF Brochure Download Spotlight ────── */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Details */}
              <div className="lg:col-span-8">
                <span className="text-xs uppercase tracking-widest text-gold font-bold mb-3 block">
                  OFFICIAL TECHNICAL CATALOGUE
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
                  Download Kaeser Compressor Brochure (Printable PDF)
                </h2>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                  Get full technical access to Kaeser&apos;s German engineering specifications:
                  air delivery curves, ISO 1217 Annex C/E test standards, cooling air ducting schematics,
                  and heat recovery installation blueprints.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
                  <a
                    href="/brochures/kaeser-dsd-series.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl transition-all duration-300 shadow-xl shadow-gold/20 text-sm group"
                    id="kaeser-download-brochure-spotlight"
                  >
                    <FileDown className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>Download Brochure (PDF)</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-4 border border-white/20 text-white rounded-xl hover:border-gold hover:text-gold transition-colors text-sm font-semibold"
                  >
                    <span>Request Engineering Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Brochure Badge */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative group cursor-pointer">
                  <div className="w-56 h-72 bg-gradient-to-br from-white/15 to-white/5 border border-white/20 rounded-2xl p-6 shadow-2xl flex flex-col justify-between transform group-hover:-rotate-2 group-hover:scale-105 transition-all duration-500">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gold tracking-wider">KAESER</span>
                      <span className="text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded font-mono">GERMANY</span>
                    </div>

                    <div className="text-center my-auto">
                      <img
                        src="/images/logos/logo-kaeser.svg"
                        alt="Kaeser Logo"
                        className="h-10 mx-auto object-contain brightness-0 invert mb-3 opacity-90"
                      />
                      <div className="text-white font-heading font-bold text-sm leading-tight">
                        ROTARY SCREW COMPRESSORS
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        2.2 kW – 515 kW
                      </div>
                    </div>

                    <div className="text-center pt-3 border-t border-white/10 text-[11px] text-gray-400">
                      Complete Range • Full Specifications
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Consultation CTA ───────────────────── */}
      <section className="py-20 bg-gray-50 text-center border-t border-gray-200">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-heading font-bold text-navy mb-4">
            Need Expert Assistance Selecting Your Kaeser System?
          </h2>
          <p className="text-slate-custom text-base mb-8 leading-relaxed">
            Our certified compressed air engineers conduct Air Demand Analysis (ADA) to measure your exact plant flow requirements,
            eliminating pressure drops and optimizing life-cycle power costs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <Button href="/contact" size="lg" showArrow id="kaeser-consultation-cta">
              Schedule Free Air Audit
            </Button>
            <a
              href="tel:9212303793"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors text-sm shadow-md"
            >
              Call Sales (Bhiwadi / Haridwar): 9212303793
            </a>
          </div>

          {/* Direct Technical Contacts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left pt-6 border-t border-gray-200">
            <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                SALES (BHIWADI)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Subhash</div>
              <a href="tel:9212303793" className="text-xs font-mono font-bold text-navy hover:text-gold transition-colors block mt-1">
                9212303793
              </a>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                SALES (HARIDWAR)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Surendra Upadhyay</div>
              <a href="tel:9212303793" className="text-xs font-mono font-bold text-navy hover:text-gold transition-colors block mt-1">
                9212303793
              </a>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                SERVICE (BHIWADI)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Vikram Pradhan</div>
              <a href="tel:9212303795" className="text-xs font-mono font-bold text-navy hover:text-gold transition-colors block mt-1">
                9212303795
              </a>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                SERVICE (BHIWADI)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Sumit Tiwari</div>
              <a href="tel:9911978822" className="text-xs font-mono font-bold text-navy hover:text-gold transition-colors block mt-1">
                9911978822
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
