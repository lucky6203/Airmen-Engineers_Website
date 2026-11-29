'use client';

// ============================================
// Airmen Engineers — Kaeser Large Rotary Screw Compressors (75 to 515 kW)
// Exact match to Compact/Mid-Sized Compressors design & Kaeser official layout:
// 1. DSD rotary screw compressor, T-version with refrigeration dryer
// 2. DSDX rotary screw compressor
// 3. ESD rotary screw compressors
// 4. FSD rotary screw compressors
// 5. HSD series rotary screw compressor
// 6. HSD SFC series rotary screw compressor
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

export interface LargeCardData {
  id: string;
  category: 'dsd' | 'dsdx' | 'esd' | 'fsd' | 'hsd';
  title: string;
  subtitle?: string;
  leadText: string;
  bullets: string[];
  quickEntryLabel: string;
  image: string;
  kaeserUrl: string;
  internalLink?: string;
}

// ── Complete 6 Large Cards Dataset (Images 1 & 2) ──
export const LARGE_6_CARDS: LargeCardData[] = [
  // Card 1 (from Screenshot Image 1)
  {
    id: 'large-card-1',
    category: 'dsd',
    title: 'DSD rotary screw compressor, T-version with refrigeration dryer',
    subtitle: 'DSD T-Series • Integrated Refrigeration Dryer • 75 – 132 kW',
    leadText:
      'Kaeser DSD T rotary screw compressors combine heavy-duty continuous compressed air generation with an integrated, thermally shielded refrigeration dryer inside the main soundproof enclosure.',
    bullets: [
      'Motor power: 75 to 132 kW (100 to 180 hp)',
      'Flow rate: 13.06 to 25.15 m³/min (461 to 888 cfm) at 5.5 to 15 bar',
      'Integrated thermal-mass refrigeration dryer delivers pressure dew point down to +3°C',
      'Loss-free 1:1 direct drive connects motor and airend without gears or transmission slip',
      'Electronic ECO-DRAIN condensate drain removes accumulated moisture without air loss',
    ],
    quickEntryLabel: 'DSD rotary screw compressor, T-version with refrigeration dryer >',
    image: '/images/compressors/kaeser-dsd-dryer.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20DSD%20T%20Refrigeration%20Dryer',
  },

  // Card 2 (from Screenshot Image 1)
  {
    id: 'large-card-2',
    category: 'dsdx',
    title: 'DSDX rotary screw compressor',
    subtitle: 'DSDX Series • Extended Large Range • 132 – 160 kW',
    leadText:
      'The DSDX series extends high-efficiency air delivery for large industrial facilities, featuring optimized SIGMA PROFILE airend geometry and low-speed rotor operation.',
    bullets: [
      'Motor power: 132 to 160 kW (180 to 215 hp)',
      'Flow rate: 25.15 to 30.20 m³/min (888 to 1,066 cfm) at 5.5 to 15 bar',
      'Precision 1:1 direct coupling driven by Super Premium Efficiency IE4 drive motor',
      'Dynamic Electronic Thermal Management (ETM) maintains fluid temperature above condensate threshold',
      'Available with Sigma Frequency Control (SFC) variable-speed drive for dynamic consumption',
    ],
    quickEntryLabel: 'DSDX rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-main.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20DSDX%20Rotary%20Screw%20Compressor',
  },

  // Card 3 (from Screenshot Image 1)
  {
    id: 'large-card-3',
    category: 'esd',
    title: 'ESD rotary screw compressors',
    subtitle: 'ESD Series • Heavy Manufacturing Benchmark • 200 – 250 kW',
    leadText:
      'Engineered for 24/7 demanding production in automotive, steel, and foundry facilities, ESD series compressors deliver exceptional volume air supply with class-leading specific power.',
    bullets: [
      'Motor power: 200 to 250 kW (270 to 335 hp)',
      'Flow rate: 36.20 to 47.20 m³/min (1,278 to 1,667 cfm) at 5.5 to 15 bar',
      'Dual radial cooling fans with independent exhaust ducting capability',
      'Service-friendly walk-in enclosure with all routine maintenance components accessible from the front',
      'Integrated internal oil mist separation guarantees residual oil content below 2 mg/m³',
    ],
    quickEntryLabel: 'ESD rotary screw compressors >',
    image: '/images/KAESER DSD 240 Industrial Compressor.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20ESD%20Rotary%20Screw%20Compressor',
  },

  // Card 4 (from Screenshot Image 1)
  {
    id: 'large-card-4',
    category: 'fsd',
    title: 'FSD rotary screw compressors',
    subtitle: 'FSD Series • Ultra-High Capacity Powerhouse • 250 – 315 kW',
    leadText:
      'Kaeser FSD compressors are heavy-duty industrial giants, built to deliver massive continuous air volumes with lowest life-cycle operating costs for major production facilities.',
    bullets: [
      'Motor power: 250 to 315 kW (335 to 425 hp)',
      'Massive flow delivery: 48.20 to 58.40 m³/min (1,702 to 2,062 cfm) at 5.5 to 15 bar',
      'Extra-large SIGMA PROFILE rotors rotating at exceptionally low RPM for decades of durability',
      'Compatible with up to 96% heat recovery systems producing hot water up to +70°C for plant utilities',
      'Full Industry 4.0 connectivity with SIGMA CONTROL 2 and master SAM 4.0 coordination',
    ],
    quickEntryLabel: 'FSD rotary screw compressors >',
    image: '/images/compressors/kaeser-dsd-system-flow.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20FSD%20Rotary%20Screw%20Compressor',
  },

  // Card 5 (from Screenshot Image 2)
  {
    id: 'large-card-5',
    category: 'hsd',
    title: 'HSD series rotary screw compressor',
    subtitle: 'HSD Series • Dual-System Compressor • 360 – 500 kW',
    leadText:
      'The revolutionary HSD series houses two completely independent compressor units inside a single compact housing, delivering unmatched flexibility and huge floor space savings.',
    bullets: [
      'Motor power: 360 to 500 kW (480 to 670 hp)',
      'Enormous airflow capacity: 66.40 to 84.40 m³/min (2,345 to 2,980 cfm)',
      'Two independent airends and drive systems provide 100% built-in redundancy during maintenance',
      'Requires up to 40% less floor space than two separate compressor installations',
      'Stepped sequence control activates the second airend seamlessly as air demand increases',
    ],
    quickEntryLabel: 'HSD series rotary screw compressor >',
    image: '/images/Kaeser HSD 600 Compressor Banner.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20HSD%20Dual%20System%20Compressor',
  },

  // Card 6 (from Screenshot Image 2)
  {
    id: 'large-card-6',
    category: 'hsd',
    title: 'HSD SFC series rotary screw compressor',
    subtitle: 'HSD SFC Series • Dual System with Variable Speed • 360 – 515 kW',
    leadText:
      'Combining the dual-system HSD architecture with Siemens frequency control on one compressor module, providing maximum efficiency across the entire volume spectrum.',
    bullets: [
      'Motor power: 360 to 515 kW (480 to 700 hp)',
      'Wide modulation flow rate: 16.50 to 89.00 m³/min (582 to 3,143 cfm)',
      'Base-load unit runs at optimum fixed speed while SFC unit modulates smoothly with demand spikes',
      'Completely eliminates unloaded idling power loss across variable multi-shift industrial plants',
      'Seamless integration with master SIGMA AIR MANAGER 4.0 for predictive load optimization',
    ],
    quickEntryLabel: 'HSD SFC series rotary screw compressor >',
    image: '/images/Kaeser HSD 600 Compressor Banner.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/large-rotary-screw-compressors-from-75-to-515-kw',
    internalLink: '/contact?product=Kaeser%20HSD%20SFC%20Variable%20Speed',
  },
];

// ── Complete Models Specifications Table ────
export const LARGE_MODELS_MATRIX = [
  {
    model: 'DSD 145',
    series: 'DSD',
    type: 'Standard / T / SFC',
    powerKw: '75 kW',
    powerHp: '100 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '13.06 – 14.85 m³/min',
    flowCfm: '461 – 524 cfm',
    soundDb: '70 dB(A)',
    dimensions: '2150 × 1400 × 2040 mm',
    weightKg: '2,650 kg',
  },
  {
    model: 'DSD 175',
    series: 'DSD',
    type: 'Standard / T / SFC',
    powerKw: '90 kW',
    powerHp: '125 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '15.60 – 17.85 m³/min',
    flowCfm: '551 – 630 cfm',
    soundDb: '71 dB(A)',
    dimensions: '2150 × 1400 × 2040 mm',
    weightKg: '2,800 kg',
  },
  {
    model: 'DSD 205',
    series: 'DSD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '110 kW',
    powerHp: '150 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '18.90 – 21.30 m³/min',
    flowCfm: '667 – 752 cfm',
    soundDb: '72 dB(A)',
    dimensions: '2150 × 1400 × 2040 mm',
    weightKg: '3,050 kg',
  },
  {
    model: 'DSD 240',
    series: 'DSD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '132 kW',
    powerHp: '180 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '21.50 – 25.15 m³/min',
    flowCfm: '759 – 888 cfm',
    soundDb: '73 dB(A)',
    dimensions: '2150 × 1400 × 2040 mm',
    weightKg: '3,250 kg',
  },
  {
    model: 'DSDX 245',
    series: 'DSDX',
    type: 'Standard / T / SFC',
    powerKw: '132 kW',
    powerHp: '180 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '25.15 – 27.80 m³/min',
    flowCfm: '888 – 982 cfm',
    soundDb: '73 dB(A)',
    dimensions: '2350 × 1450 × 2100 mm',
    weightKg: '3,450 kg',
  },
  {
    model: 'DSDX 305',
    series: 'DSDX',
    type: 'Standard / T / SFC',
    powerKw: '160 kW',
    powerHp: '215 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '27.50 – 30.20 m³/min',
    flowCfm: '971 – 1,066 cfm',
    soundDb: '74 dB(A)',
    dimensions: '2350 × 1450 × 2100 mm',
    weightKg: '3,650 kg',
  },
  {
    model: 'ESD 352',
    series: 'ESD',
    type: 'Standard / SFC',
    powerKw: '200 kW',
    powerHp: '270 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '36.20 – 41.50 m³/min',
    flowCfm: '1,278 – 1,466 cfm',
    soundDb: '74 dB(A)',
    dimensions: '2700 × 1650 × 2200 mm',
    weightKg: '4,600 kg',
  },
  {
    model: 'ESD 442',
    series: 'ESD',
    type: 'Standard / SFC',
    powerKw: '250 kW',
    powerHp: '335 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '42.00 – 47.20 m³/min',
    flowCfm: '1,483 – 1,667 cfm',
    soundDb: '75 dB(A)',
    dimensions: '2700 × 1650 × 2200 mm',
    weightKg: '4,900 kg',
  },
  {
    model: 'FSD 475',
    series: 'FSD',
    type: 'Standard / SFC',
    powerKw: '250 kW',
    powerHp: '335 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '48.20 – 52.80 m³/min',
    flowCfm: '1,702 – 1,865 cfm',
    soundDb: '76 dB(A)',
    dimensions: '3050 × 1850 × 2300 mm',
    weightKg: '5,800 kg',
  },
  {
    model: 'FSD 575',
    series: 'FSD',
    type: 'Standard / SFC',
    powerKw: '315 kW',
    powerHp: '425 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '53.50 – 58.40 m³/min',
    flowCfm: '1,889 – 2,062 cfm',
    soundDb: '77 dB(A)',
    dimensions: '3050 × 1850 × 2300 mm',
    weightKg: '6,400 kg',
  },
  {
    model: 'HSD 662',
    series: 'HSD',
    type: 'Dual Standard / Dual SFC',
    powerKw: '360 kW',
    powerHp: '480 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '66.40 – 72.50 m³/min',
    flowCfm: '2,345 – 2,560 cfm',
    soundDb: '78 dB(A)',
    dimensions: '3800 × 2100 × 2350 mm',
    weightKg: '8,900 kg',
  },
  {
    model: 'HSD 842',
    series: 'HSD',
    type: 'Dual Standard / Dual SFC',
    powerKw: '500 – 515 kW',
    powerHp: '670 – 700 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 15 bar',
    flowM3Min: '78.50 – 89.00 m³/min',
    flowCfm: '2,772 – 3,143 cfm',
    soundDb: '79 dB(A)',
    dimensions: '4200 × 2150 × 2400 mm',
    weightKg: '10,500 kg',
  },
];

export default function KaeserLargeClient() {
  const [filterCardCategory, setFilterCardCategory] = useState<string>('all');
  const [filterSeries, setFilterSeries] = useState<string>('all');

  const filteredCards =
    filterCardCategory === 'all'
      ? LARGE_6_CARDS
      : LARGE_6_CARDS.filter((c) => c.category === filterCardCategory);

  const filteredModels =
    filterSeries === 'all'
      ? LARGE_MODELS_MATRIX
      : LARGE_MODELS_MATRIX.filter((m) => m.series.toLowerCase() === filterSeries.toLowerCase());

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* ── Breadcrumb Navigation ──────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Products', href: '/products' },
          { label: 'Kaeser Kompressoren', href: '/kaeser' },
          { label: 'Large rotary screw compressors from 75 to 515 kW' },
        ]}
      />

      {/* ── Official Kaeser Header / Hero (Image 2 style) ── */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-10 sm:py-14 border-b border-stone-200/90">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent_60%)] pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
              Large rotary screw compressors from 75 to 515 kW
            </h1>

            {/* Sub-headline / Lead */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
              Large rotary screw compressors from KAESER provide everything you require for heavy-duty industrial compressed air delivery with maximum efficiency, reliability, and dual-system redundancy.
            </p>

            {/* Overview subtitle */}
            <div className="pt-2 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-700">
                An overview of our large rotary screw compressors (6 models &amp; series configurations)
              </span>

              <div className="flex items-center gap-3">
                <Button
                  href="/contact?product=Kaeser%20Large%20Rotary%20Screw%20Compressors"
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
              <span className="text-sm sm:text-base font-bold text-navy font-heading">75 to 515 kW</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Flow Rate (FAD)</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">13.06 – 89.00 m³/min</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Drive System</span>
              <span className="text-sm sm:text-base font-bold text-navy font-heading">1:1 Direct Drive &amp; Dual System</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Motor Efficiency</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">IE4 / IE5 Ultra-Premium</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 6 Cards Section (Styled exactly like Compact Image 2) ── */}
      <section className="py-12 bg-slate-50">
        <Container>
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All 6 Configurations' },
              { id: 'dsd', label: 'DSD & DSDX (Cards 1 – 2)' },
              { id: 'esd', label: 'ESD Series (Card 3)' },
              { id: 'fsd', label: 'FSD Series (Card 4)' },
              { id: 'hsd', label: 'HSD Dual-System (Cards 5 – 6)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCardCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all ${
                  filterCardCategory === tab.id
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
            {filteredCards.map((card) => (
              <div
                key={card.id}
                id={card.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow group"
              >
                {/* ── Left: Grey Background Stage with Image & Title ── */}
                <div className="md:w-[42%] lg:w-[40%] bg-[#efefef] p-6 sm:p-7 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-200">
                  {/* Title (Bold, Underlined like Image 2) */}
                  <h3 className="font-heading font-bold text-slate-900 text-base sm:text-lg lg:text-xl underline decoration-slate-400 underline-offset-4 hover:text-amber-600 transition-colors mb-1">
                    <Link href={card.internalLink || '/contact'}>{card.title}</Link>
                  </h3>

                  {card.subtitle && (
                    <span className="text-xs font-semibold text-slate-500 block mb-3">
                      {card.subtitle}
                    </span>
                  )}

                  {/* Product Image Stage Centered */}
                  <div className="my-auto py-4 flex items-center justify-center min-h-[190px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="max-h-48 sm:max-h-56 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Kaeser Signature Arrow Tab / Pointer on Right Edge (Desktop) */}
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full z-10 w-0 h-0 border-y-[10px] border-y-transparent border-l-[12px] border-l-[#efefef]" />
                </div>

                {/* ── Right: White Content Area (Exact Image 2 layout) ── */}
                <div className="md:w-[58%] lg:w-[60%] p-6 sm:p-8 flex flex-col justify-between bg-white">
                  <div>
                    {/* Lead Paragraph */}
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-5">
                      {card.leadText}
                    </p>

                    {/* Bullet Points with Square Dots */}
                    <ul className="space-y-2.5 mb-6">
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

      {/* ── Complete Models Specifications Table ────── */}
      <section className="py-14 bg-white border-t border-b border-gray-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy">
              Large Compressor Model Matrix (DSD • DSDX • ESD • FSD • HSD)
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Comprehensive technical metrics across 12 heavy-duty industrial configurations from 75 to 515 kW.
            </p>
          </div>

          {/* Table Series Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {['all', 'DSD', 'DSDX', 'ESD', 'FSD', 'HSD'].map((series) => (
              <button
                key={series}
                onClick={() => setFilterSeries(series)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterSeries === series
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                }`}
              >
                {series === 'all' ? 'All Series (12 Models)' : `${series} Series`}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-stone-200 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-100 text-slate-700 font-bold uppercase text-[11px] border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">Model</th>
                  <th className="py-3 px-3">Series</th>
                  <th className="py-3 px-3">Available Types</th>
                  <th className="py-3 px-3">Motor Power</th>
                  <th className="py-3 px-3">Working Pressure</th>
                  <th className="py-3 px-3">Flow Rate (FAD)</th>
                  <th className="py-3 px-3">Sound Level</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                {filteredModels.map((row, index) => (
                  <tr key={index} className="hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900 font-heading">
                      {row.model}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[11px]">
                        {row.series}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 text-xs">{row.type}</td>
                    <td className="py-3 px-3 font-semibold text-slate-900">
                      {row.powerKw}
                      <span className="text-[11px] text-slate-500 block font-normal">
                        ({row.powerHp})
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 text-xs">{row.pressureBar}</td>
                    <td className="py-3 px-3 font-semibold text-amber-700">
                      {row.flowM3Min}
                      <span className="text-[11px] text-slate-500 block font-normal">
                        ({row.flowCfm})
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 text-xs">{row.soundDb}</td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/contact?product=${encodeURIComponent('Kaeser ' + row.model)}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 hover:text-navy px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors"
                      >
                        Enquire
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ── Consultation & Local Support CTA (Matching Compact) ── */}
      <section className="py-14 bg-white text-center border-t border-gray-200">
        <Container className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy mb-3">
            Need Guidance Choosing Your Kaeser Large Compressor?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed max-w-2xl mx-auto">
            Our certified compressed air engineers help calculate your exact high-volume CFM requirement, evaluate pressure dew point targets, and recommend the optimal DSD, ESD, FSD, or HSD dual-system for lowest lifecycle operating cost.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Button
              href="/contact?product=Kaeser%20Large%20Rotary%20Screw%20Compressors"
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
