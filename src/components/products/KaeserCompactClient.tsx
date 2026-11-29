'use client';

// ============================================
// Airmen Engineers — Kaeser Compact Rotary Screw Compressors (Up to 22 kW)
// Exact match to Kaeser official design (Image 2 style) & full 11-card catalog:
// 1. Standard compressed air stations (SXC series)
// 2. Premium compressed air stations (AIRCENTER)
// 3. With belt drive (Rotary screw compressors)
// 4. Compressed Air System Basic Models: The SXC "Compact" Series
// 5. Premium Compressed Air Stations: AIRCENTER - SX AIRCENTER
// 6. Premium Compressed Air Stations: AIRCENTER - The SM AIRCENTER
// 7. Premium Compressed Air Stations: AIRCENTER - SK AIRCENTER (22)
// 8. SX rotary screw compressor with V-belt drive
// 9. SM rotary screw compressor with V-belt drive
// 10. SK rotary screw compressor with V-belt drive
// 11. ASK rotary screw compressor with V-belt drive
// ============================================

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ExternalLink,
  FileDown,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  Wind,
  Zap,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';
import Container from '@/components/common/Container';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/common/Button';

export interface CompactCardData {
  id: string;
  category: 'standard' | 'aircenter' | 'beltdrive';
  title: string;
  subtitle?: string;
  leadText: string;
  bullets: string[];
  quickEntryLabel: string;
  image: string;
  kaeserUrl: string;
  internalLink?: string;
}

// ── Complete 11 Cards Dataset ───────────────
export const COMPACT_11_CARDS: CompactCardData[] = [
  // Card 1
  {
    id: 'card-1',
    category: 'standard',
    title: 'Standard compressed air stations',
    subtitle: 'SXC Series • All-In-One Solution',
    leadText:
      'All-in-one on just 0.62 m² with the SXC series And the best part of it: You can start work immediately!',
    bullets: [
      'Up to 5.5 kW',
      'With rugged polyethylene enclosure',
      'SIGMA CONTROL BASIC controller with electricity-saving start-stop control',
    ],
    quickEntryLabel: 'Standard compressed air stations >',
    image: '/images/servicepage img/KAESER SXC 4 Industrial Compressor.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/standard-models',
    internalLink: '/contact?product=Kaeser%20Standard%20Compressed%20Air%20Stations%20SXC',
  },

  // Card 2
  {
    id: 'card-2',
    category: 'aircenter',
    title: 'Premium compressed air stations',
    subtitle: 'AIRCENTER Series • Industrial Grade',
    leadText:
      'AIRCENTERS from KAESER for industry and trade – a large selection of premium quality machines',
    bullets: [
      'Up to 15 kW',
      'Nine models to choose from',
      'Efficient SIGMA CONTROL controller with electricity-saving control modes',
    ],
    quickEntryLabel: 'Premium compressed air stations >',
    image: '/images/servicepage img/Yellow KAESER Industrial Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/premium-models',
    internalLink: '/contact?product=Kaeser%20Premium%20AIRCENTER%20Stations',
  },

  // Card 3
  {
    id: 'card-3',
    category: 'beltdrive',
    title: 'With belt drive',
    subtitle: 'Rotary Screw Compressors • Outstanding Reliability',
    leadText:
      'KAESER rotary screw compressors with belt drive provide outstanding efficiency and reliability.',
    bullets: [
      'Up to 22 kW',
      'Highly-efficient power transmission thanks to automatic belt tensioning',
      'With energy-saving SIGMA profile',
    ],
    quickEntryLabel: 'Rotary screw compressors with belt drive >',
    image: '/images/compressors/kaeser-dsd-main.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/with-belt-drive',
    internalLink: '/contact?product=Kaeser%20Rotary%20Screw%20Compressors%20With%20Belt%20Drive',
  },

  // Card 4
  {
    id: 'card-4',
    category: 'standard',
    title: 'Compressed Air System Basic Models: The SXC "Compact" Series',
    subtitle: 'SXC "compact" series rotary screw compressors',
    leadText:
      'SXC – integrated compressed air packages with minimal space requirement: Turnkey solutions',
    bullets: [
      'Motor power: 2.2 to 5.5 kW (Flow rate: 0.26 to 0.80 m³/min)',
      'Complete turnkey package: Rotary screw compressor, refrigeration dryer and air receiver in one unit',
      'Corrosion-proof, soundproofed polyethylene double-wall enclosure',
      'Simply connect power and air line, start work immediately',
    ],
    quickEntryLabel: 'SXC "compact" series rotary screw compressors >',
    image: '/images/servicepage img/KAESER SXC 4 Industrial Compressor.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/standard-models',
    internalLink: '/contact?product=Kaeser%20SXC%20Compact%20Series',
  },

  // Card 5
  {
    id: 'card-5',
    category: 'aircenter',
    title: 'Premium Compressed Air Stations: AIRCENTER',
    subtitle: 'SX AIRCENTER • Complete Air Station',
    leadText:
      'SX AIRCENTER – space-saving all-in-one compressed air station for workshops and smaller trade applications.',
    bullets: [
      'Motor power: 2.2 to 5.5 kW',
      'Flow rate: 0.26 to 0.80 m³/min at 8, 11, or 15 bar',
      'Integrated refrigeration dryer and 200-litre air receiver in ~1 m² footprint',
      'Equipped with SIGMA CONTROL 2 controller for intelligent demand matching',
    ],
    quickEntryLabel: 'SX AIRCENTER >',
    image: '/images/servicepage img/Yellow KAESER Industrial Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/premium-models',
    internalLink: '/contact?product=Kaeser%20SX%20AIRCENTER',
  },

  // Card 6
  {
    id: 'card-6',
    category: 'aircenter',
    title: 'Premium Compressed Air Stations: AIRCENTER',
    subtitle: 'SM AIRCENTER • Continuous Duty Station',
    leadText:
      'The SM AIRCENTER is a complete compressed air station providing high-efficiency continuous performance.',
    bullets: [
      'Motor power: 5.5 to 9 kW',
      'Flow rate: 0.50 to 1.50 m³/min',
      'Integrated thermal-mass refrigeration dryer delivers consistent +3°C pressure dew point',
      'Available with SFC variable-speed frequency control to match fluctuating demand',
    ],
    quickEntryLabel: 'SM AIRCENTER >',
    image: '/images/Industrial Yellow KAESER Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/premium-models',
    internalLink: '/contact?product=Kaeser%20SM%20AIRCENTER',
  },

  // Card 7
  {
    id: 'card-7',
    category: 'aircenter',
    title: 'Premium Compressed Air Stations: AIRCENTER',
    subtitle: 'SK AIRCENTER (22) • Heavy Industrial Trade',
    leadText:
      'SK AIRCENTER (22) – top-tier compressed air station for high-demand industrial operations.',
    bullets: [
      'Motor power: 11 to 15 kW',
      'Flow rate: 1.00 to 2.70 m³/min (pressure up to 15 bar)',
      'High-capacity 350-litre air receiver and high-efficiency refrigeration dryer module',
      'High-efficiency IE3 / IE4 motors with energy-saving SIGMA PROFILE rotors',
    ],
    quickEntryLabel: 'SK AIRCENTER (22) >',
    image: '/images/servicepage img/Yellow KAESER Industrial Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/premium-models',
    internalLink: '/contact?product=Kaeser%20SK%20AIRCENTER%2022',
  },

  // Card 8 (From Screenshot Image 1)
  {
    id: 'card-8',
    category: 'beltdrive',
    title: 'SX rotary screw compressor',
    subtitle: 'Rotary screw compressor with V-belt drive',
    leadText:
      'Kaeser SX rotary screw compressor with V-belt drive — the entry model delivering pure efficiency and reliability for workshop trades.',
    bullets: [
      'Motor power: 2.2 to 5.5 kW (3 to 7.5 hp)',
      'Flow rate: 0.26 to 0.80 m³/min (at 7.5, 10, or 15 bar)',
      'Automatic V-belt tensioning guarantees consistent transmission efficiency and long belt life',
      'Energy-saving SIGMA PROFILE rotors deliver up to 15% more compressed air per kW',
      'Ultra-quiet soundproofed enclosure down to 60 dB(A) for direct point-of-use placement',
    ],
    quickEntryLabel: 'SX rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-main.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/with-belt-drive',
    internalLink: '/contact?product=Kaeser%20SX%20Rotary%20Screw%20Compressor',
  },

  // Card 9 (From Screenshot Image 1)
  {
    id: 'card-9',
    category: 'beltdrive',
    title: 'SM rotary screw compressor',
    subtitle: 'Rotary screw compressor with V-belt drive',
    leadText:
      'Kaeser SM rotary screw compressor with V-belt drive — high-efficiency compressed air generation with minimal footprint.',
    bullets: [
      'Motor power: 5.5 to 9 kW (7.5 to 12 hp)',
      'Flow rate: 0.50 to 1.50 m³/min (at 8, 11, or 15 bar)',
      'High-efficiency IE3 / IE4 drive motors paired with low-speed SIGMA PROFILE airend',
      'Low-maintenance belt drive with automatic tensioning for long belt service life',
      'Optional T version with integrated refrigeration dryer module',
    ],
    quickEntryLabel: 'SM rotary screw compressor >',
    image: '/images/Industrial Yellow KAESER Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/with-belt-drive',
    internalLink: '/contact?product=Kaeser%20SM%20Rotary%20Screw%20Compressor',
  },

  // Card 10 (From Screenshot Image 1)
  {
    id: 'card-10',
    category: 'beltdrive',
    title: 'SK rotary screw compressor',
    subtitle: 'Rotary screw compressor with V-belt drive',
    leadText:
      'Kaeser SK rotary screw compressor with V-belt drive — robust industrial workhorse for continuous demanding duty.',
    bullets: [
      'Motor power: 11 to 15 kW (15 to 20 hp)',
      'Flow rate: 1.00 to 2.70 m³/min (at 8, 11, or 15 bar)',
      'Advanced SIGMA CONTROL 2 internal controller with RFID access and web server',
      'Flow-optimized inlet valve and heavy-duty intake air filtration',
      'Available in standard, T (refrigeration dryer), and SFC (variable speed) configurations',
    ],
    quickEntryLabel: 'SK rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-cutaway.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/with-belt-drive',
    internalLink: '/contact?product=Kaeser%20SK%20Rotary%20Screw%20Compressor',
  },

  // Card 11 (From Screenshot Image 1)
  {
    id: 'card-11',
    category: 'beltdrive',
    title: 'ASK rotary screw compressor',
    subtitle: 'Rotary screw compressor with V-belt drive',
    leadText:
      'Kaeser ASK rotary screw compressor with V-belt drive — the highest-capacity tier of Kaeser compact compressors up to 22 kW.',
    bullets: [
      'Motor power: 15 to 22 kW (20 to 30 hp)',
      'Flow rate: 1.93 to 4.45 m³/min (at 6, 7.5, 10, 11, or 15 bar)',
      'Models: ASK 28 (15 kW), ASK 34 (18.5 kW), and ASK 40 (22 kW)',
      'Automatic V-belt tensioning system ensuring zero transmission slippage',
      'Available with Sigma Frequency Control (SFC) for precise variable-speed demand matching',
    ],
    quickEntryLabel: 'ASK rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-system-flow.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/compact-rotary-screw-compressors-up-to-22-kw/with-belt-drive',
    internalLink: '/contact?product=Kaeser%20ASK%20Rotary%20Screw%20Compressor',
  },
];

export default function KaeserCompactClient() {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredCards =
    filterCategory === 'all'
      ? COMPACT_11_CARDS
      : COMPACT_11_CARDS.filter((c) => c.category === filterCategory);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* ── Breadcrumb Navigation ──────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Products', href: '/products' },
          { label: 'Kaeser Kompressoren', href: '/kaeser' },
          { label: 'Compact rotary screw compressors up to 22 kW' },
        ]}
      />

      {/* ── Official Kaeser Header / Hero (Centered Desktop & Mobile) ── */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-10 sm:py-14 border-b border-stone-200/90 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent_60%)] pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight mb-3 text-center">
              Pure efficiency with minimal space requirement
            </h1>

            {/* Sub-headline / Lead */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl mx-auto text-center">
              Compact rotary screw compressors from KAESER provide everything you require for an efficient compressed air supply with minimal space requirement.
            </p>

            {/* Overview subtitle & CTA buttons */}
            <div className="pt-3 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-center gap-4 text-center w-full">
              <span className="text-xs sm:text-sm font-semibold text-slate-700 text-center">
                An overview of our small rotary screw compressors (11 models &amp; configurations)
              </span>

              <div className="flex items-center justify-center gap-3">
                <Button
                  href="/contact?product=Kaeser%20Compact%20Rotary%20Screw%20Compressors"
                  size="sm"
                  showArrow
                  className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold"
                >
                  Request Quote
                </Button>
                <a
                  href="/brochures/kaeser-dsd-series.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-amber-600"
                >
                  <FileDown className="w-4 h-4 text-amber-500" />
                  <span>Brochure (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Key Highlights Strip ─────────────────────── */}
      <section className="py-4 bg-white border-b border-gray-200">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Motor Power</span>
              <span className="text-sm sm:text-base font-bold text-navy font-heading">Up to 22 kW</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Flow Rate (FAD)</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">0.26 – 4.45 m³/min</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Drive System</span>
              <span className="text-sm sm:text-base font-bold text-navy font-heading">Automatic Belt Tensioning</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Footprint</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">From just 0.62 m²</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 11 Cards Section (Styled exactly like Image 2) ── */}
      <section className="py-12 bg-slate-50">
        <Container>
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All 11 Configurations' },
              { id: 'standard', label: 'Standard SXC Stations (Cards 1, 4)' },
              { id: 'aircenter', label: 'Premium AIRCENTER (Cards 2, 5, 6, 7)' },
              { id: 'beltdrive', label: 'With Belt Drive: SX / SM / SK / ASK (Cards 3, 8-11)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all ${
                  filterCategory === tab.id
                    ? 'bg-navy text-white shadow-md border-2 border-amber-400'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards List */}
          <div className="space-y-6 max-w-5xl mx-auto">
            {filteredCards.map((card, index) => (
              <div
                key={card.id}
                id={card.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow group"
              >
                {/* ── Left: Transparent Background Stage with Image & Title ── */}
                <div className="md:w-[42%] lg:w-[40%] bg-transparent p-6 sm:p-7 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-100 items-center md:items-start text-center md:text-left">
                  {/* Title (Bold, Underlined like Image 2) */}
                  <h3 className="font-heading font-bold text-slate-900 text-base sm:text-lg lg:text-xl underline decoration-slate-400 underline-offset-4 hover:text-amber-600 transition-colors mb-1 text-center md:text-left w-full">
                    <Link href={card.internalLink || '/contact'}>{card.title}</Link>
                  </h3>

                  {card.subtitle && (
                    <span className="text-xs font-semibold text-slate-500 block mb-3 text-center md:text-left w-full">
                      {card.subtitle}
                    </span>
                  )}

                  {/* Product Image Stage Centered with transparent background */}
                  <div className="my-auto py-4 flex items-center justify-center min-h-[190px] w-full bg-transparent">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="max-h-48 sm:max-h-56 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105 bg-transparent"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* ── Right: White Content Area (Exact Image 2 layout) ── */}
                <div className="md:w-[58%] lg:w-[60%] p-6 sm:p-8 flex flex-col justify-between bg-white text-center md:text-left">
                  <div>
                    {/* Lead Paragraph */}
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-5 text-center md:text-left">
                      {card.leadText}
                    </p>

                    {/* Bullet Points with Square Dots */}
                    <ul className="space-y-2.5 mb-6 inline-block md:block mx-auto text-left">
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

                  {/* Quick Entry Section */}
                  <div className="pt-4 border-t border-slate-100">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm block mb-2 text-center md:text-left">
                      Quick entry
                    </span>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                      <Link
                        href={card.internalLink || `/contact?product=${encodeURIComponent(card.title)}`}
                        className="inline-flex items-center justify-center gap-1 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline"
                      >
                        <span>{card.quickEntryLabel}</span>
                        <ChevronRight className="w-4 h-4 text-sky-700" />
                      </Link>

                      <div className="flex items-center justify-center gap-3">
                        <Link
                          href={`/contact?product=${encodeURIComponent('Kaeser ' + card.title)}`}
                          className="text-[11px] font-bold text-amber-700 hover:text-navy px-2.5 py-1 rounded bg-amber-50 border border-amber-200 transition-colors"
                        >
                          Enquire Now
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
        </Container>
      </section>

      {/* ── Consultation & Local Support CTA ─────────── */}
      <section className="py-14 bg-white text-center border-t border-gray-200">
        <Container className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy mb-3">
            Need Guidance Choosing Your Kaeser Compact Compressor?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed max-w-2xl mx-auto">
            Our certified compressed air engineers help calculate your exact CFM requirement and recommend the optimal compact station with minimal lifecycle electrical expense.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Button
              href="/contact?product=Kaeser%20Compact%20Rotary%20Screw%20Compressors"
              size="lg"
              showArrow
            >
              Request Free Consultation
            </Button>
            <a
              href="tel:9212303793"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors text-sm shadow-md"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              Call Technical Sales: 9212303793
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                SALES (BHIWADI)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Subhash</div>
              <a href="tel:9212303793" className="text-xs font-mono font-bold text-navy hover:text-amber-600 transition-colors block mt-1">
                9212303793
              </a>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                SALES (HARIDWAR)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Surendra Upadhyay</div>
              <a href="tel:9212303793" className="text-xs font-mono font-bold text-navy hover:text-amber-600 transition-colors block mt-1">
                9212303793
              </a>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                SERVICE (BHIWADI)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Vikram Pradhan</div>
              <a href="tel:9212303795" className="text-xs font-mono font-bold text-navy hover:text-amber-600 transition-colors block mt-1">
                9212303795
              </a>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                SERVICE (HARIDWAR)
              </span>
              <div className="font-bold text-navy text-xs mt-1.5">Mr. Sumit Tiwari</div>
              <a href="tel:9911978822" className="text-xs font-mono font-bold text-navy hover:text-amber-600 transition-colors block mt-1">
                9911978822
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
