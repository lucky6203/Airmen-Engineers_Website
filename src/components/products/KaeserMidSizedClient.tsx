'use client';

// ============================================
// Airmen Engineers — Kaeser Mid-Sized Rotary Screw Compressors (18.5 to 110 kW)
// Exact match to Compact Compressors design & Kaeser official layout:
// 1. ASD rotary screw compressors
// 2. ASD rotary screw compressors, T-versions with refrigeration dryer
// 3. ASD rotary screw compressor with synchronous reluctance motor
// 4. BSD rotary screw compressor
// 5. BSD rotary screw compressor, T-version with refrigeration dryer
// 6. CSD/CSDX rotary screw compressor
// 7. CSDX rotary screw compressor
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

export interface MidSizedCardData {
  id: string;
  category: 'asd' | 'bsd' | 'csd';
  title: string;
  subtitle?: string;
  leadText: string;
  bullets: string[];
  quickEntryLabel: string;
  image: string;
  kaeserUrl: string;
  internalLink?: string;
}

// ── Complete 7 Mid-Sized Cards Dataset (Images 1 & 2) ──
export const MID_SIZED_7_CARDS: MidSizedCardData[] = [
  // Card 1 (from Screenshot Image 1)
  {
    id: 'mid-card-1',
    category: 'asd',
    title: 'ASD rotary screw compressors',
    subtitle: 'ASD Series • 1:1 Direct Drive • 18.5 – 30 kW',
    leadText:
      'Kaeser ASD rotary screw compressors are the dependable, energy-saving choice for workshops and mid-scale industrial plants requiring continuous, efficient compressed air delivery.',
    bullets: [
      'Motor power: 18.5 to 30 kW (25 to 40 hp)',
      'Flow rate: 2.09 to 5.53 m³/min (74 to 195 cfm) at 5.5 to 15 bar',
      'Loss-free 1:1 direct drive connects motor and airend with zero transmission loss',
      'Super Premium Efficiency IE4 drive motors equipped with Pt100 temperature sensors',
      'Electronic Thermal Management (ETM) dynamically prevents condensate buildup',
    ],
    quickEntryLabel: 'ASD rotary screw compressors >',
    image: '/images/compressors/kaeser-dsd-main.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20ASD%20Rotary%20Screw%20Compressor',
  },

  // Card 2 (from Screenshot Image 1)
  {
    id: 'mid-card-2',
    category: 'asd',
    title: 'ASD rotary screw compressors, T-versions with refrigeration dryer',
    subtitle: 'ASD T-Versions • Integrated Refrigeration Dryer',
    leadText:
      'Complete compressed air station integrating a high-efficiency thermal-mass refrigeration dryer inside the soundproofed compressor enclosure for high air purity.',
    bullets: [
      'Motor power: 18.5 to 30 kW | Delivers pressure dew point down to +3°C',
      'Eco-friendly R-513A refrigerant with low GWP and zero ozone depletion potential',
      'Thermally shielded dryer module with independent cooling airflow',
      'Zero additional plant floor space required — complete plug-and-play installation',
      'Electronic ECO-DRAIN condensate drain removes moisture with zero compressed air loss',
    ],
    quickEntryLabel: 'ASD T-versions with refrigeration dryer >',
    image: '/images/compressors/kaeser-dsd-dryer.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20ASD%20T%20Refrigeration%20Dryer',
  },

  // Card 3 (from Screenshot Image 1)
  {
    id: 'mid-card-3',
    category: 'asd',
    title: 'ASD rotary screw compressor with synchronous reluctance motor',
    subtitle: 'ASD SFC Series • IE5 Synchronous Reluctance Motor',
    leadText:
      'Equipped with variable-speed frequency inverter and ultra-efficient IE5 synchronous reluctance motor to match fluctuating demand with class IES2 system efficiency.',
    bullets: [
      'Motor power: 18.5 to 30 kW | Wide modulation range for dynamic consumption',
      'State-of-the-art IE5 synchronous reluctance motor provides maximum part-load efficiency',
      'Strict line pressure regulation within ±0.1 bar tolerance eliminates over-compression',
      'Soft starting without electrical grid current spikes protects plant infrastructure',
      'Eliminates unloaded idling losses completely, dramatically reducing energy costs',
    ],
    quickEntryLabel: 'ASD with synchronous reluctance motor >',
    image: '/images/compressors/kaeser-dsd-sfc-inverter.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20ASD%20Synchronous%20Reluctance%20Motor',
  },

  // Card 4 (from Screenshot Image 1)
  {
    id: 'mid-card-4',
    category: 'bsd',
    title: 'BSD rotary screw compressor',
    subtitle: 'BSD Series • Continuous Industrial Workhorse • 30 – 45 kW',
    leadText:
      'The BSD series is the benchmark for low specific power consumption in continuous 24/7 manufacturing operations, featuring large, low-speed SIGMA PROFILE airends.',
    bullets: [
      'Motor power: 30 to 45 kW (40 to 60 hp)',
      'Flow rate: 3.45 to 8.25 m³/min (122 to 291 cfm) at 5.5 to 15 bar',
      'Large airend rotors operating at gentle rotational speeds for exceptional longevity',
      'Radial cooling fan with high residual thrust enables ducting without auxiliary fans',
      'Cabinet-mounted remote greasing nipples for easy, safe motor bearing lubrication',
      'High ambient tolerance engineered for continuous operation up to +45°C',
    ],
    quickEntryLabel: 'BSD rotary screw compressor >',
    image: '/images/Industrial Yellow KAESER Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20BSD%20Rotary%20Screw%20Compressor',
  },

  // Card 5 (from Screenshot Image 2)
  {
    id: 'mid-card-5',
    category: 'bsd',
    title: 'BSD rotary screw compressor, T-version with refrigeration dryer',
    subtitle: 'BSD T-Version • Integrated Thermal-Mass Dryer • 30 – 45 kW',
    leadText:
      'Kaeser BSD T-versions combine robust 30 to 45 kW compressed air generation with an integrated, energy-saving refrigeration dryer module.',
    bullets: [
      'Motor power: 30 to 45 kW (Flow rate: 3.45 to 8.25 m³/min)',
      'Integrated thermal-mass refrigeration dryer delivers reliable +3°C pressure dew point',
      'Dryer compressor automatically cycles off during partial load intervals for extra energy savings',
      'Integrated roof exhaust ducting cleanly directs dryer cooling air away from the compressor room',
      'Controlled and monitored centrally via the built-in SIGMA CONTROL 2 controller',
    ],
    quickEntryLabel: 'BSD T-version with refrigeration dryer >',
    image: '/images/servicepage img/Yellow KAESER Industrial Compressor Unit.png',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20BSD%20T%20Refrigeration%20Dryer',
  },

  // Card 6 (from Screenshot Image 2)
  {
    id: 'mid-card-6',
    category: 'csd',
    title: 'CSD/CSDX rotary screw compressor',
    subtitle: 'CSD / CSDX Series • High-Performance Continuous Duty • 45 – 110 kW',
    leadText:
      'Engineered for demanding production facilities and automated manufacturing plants, CSD/CSDX compressors deliver high-volume air delivery with minimal specific power.',
    bullets: [
      'Motor power: 45 to 110 kW (60 to 150 hp)',
      'Broad volume delivery covering 4.50 to 20.50 m³/min (159 to 724 cfm)',
      'Flow-optimized pneumatic inlet valve eliminates pressure drops during loading transitions',
      'Heavy-duty intake air filter with cyclone pre-separation protects internal components',
      'Compatible with up to 96% heat recovery systems for plant hot water (+70°C)',
    ],
    quickEntryLabel: 'CSD/CSDX rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-cutaway.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20CSD%20CSDX%20Rotary%20Screw%20Compressor',
  },

  // Card 7 (from Screenshot Image 2)
  {
    id: 'mid-card-7',
    category: 'csd',
    title: 'CSDX rotary screw compressor',
    subtitle: 'CSDX Flagship Powerhouse • Multi-Pressure Variants • 75 – 110 kW',
    leadText:
      'The flagship CSDX series offers next-generation airends, modular multi-pressure configurations, and optional SFC variable speed drives for the lowest life-cycle electricity costs.',
    bullets: [
      'Motor power: 75 to 110 kW (100 to 150 hp)',
      'High-capacity airflow up to 20.50 m³/min (724 cfm) at working pressures up to 15 bar',
      'Precision modular pressure stages fine-tuned to exact factory distribution line limits',
      'Available with IE5 synchronous reluctance motor and Siemens SFC frequency inverter',
      'Full Industry 4.0 integration: Modbus TCP, Profibus DP, and Ethernet connection to SAM 4.0',
    ],
    quickEntryLabel: 'CSDX rotary screw compressor >',
    image: '/images/compressors/kaeser-dsd-system-flow.jpg',
    kaeserUrl:
      'https://www.kaeser.com/in-en/products/rotary-screw-compressors/rotary-screw-compressors-with-fluid-cooling/mid-sized-rotary-screw-compressors-from-18-to-110-kw',
    internalLink: '/contact?product=Kaeser%20CSDX%20Rotary%20Screw%20Compressor',
  },
];

// ── Complete Models Specifications Table ────
export const MID_SIZED_MODELS_MATRIX = [
  {
    model: 'ASD 35',
    series: 'ASD',
    type: 'Standard / T',
    powerKw: '18.5 kW',
    powerHp: '25 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '2.09 – 3.16 m³/min',
    flowCfm: '74 – 112 cfm',
    soundDb: '65 dB(A)',
    dimensions: '1460 × 900 × 1530 mm',
    weightKg: '585 kg',
  },
  {
    model: 'ASD 40',
    series: 'ASD',
    type: 'Standard / T / SFC',
    powerKw: '22 kW',
    powerHp: '30 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '2.62 – 3.92 m³/min',
    flowCfm: '93 – 138 cfm',
    soundDb: '66 dB(A)',
    dimensions: '1460 × 900 × 1530 mm',
    weightKg: '630 kg',
  },
  {
    model: 'ASD 50',
    series: 'ASD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '25 kW',
    powerHp: '35 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '3.10 – 4.58 m³/min',
    flowCfm: '109 – 162 cfm',
    soundDb: '67 dB(A)',
    dimensions: '1460 × 900 × 1530 mm',
    weightKg: '680 kg',
  },
  {
    model: 'ASD 60',
    series: 'ASD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '30 kW',
    powerHp: '40 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '3.80 – 5.53 m³/min',
    flowCfm: '134 – 195 cfm',
    soundDb: '69 dB(A)',
    dimensions: '1460 × 900 × 1530 mm',
    weightKg: '720 kg',
  },
  {
    model: 'BSD 65',
    series: 'BSD',
    type: 'Standard / T',
    powerKw: '30 kW',
    powerHp: '40 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '3.45 – 5.60 m³/min',
    flowCfm: '122 – 198 cfm',
    soundDb: '68 dB(A)',
    dimensions: '1590 × 1030 × 1700 mm',
    weightKg: '920 kg',
  },
  {
    model: 'BSD 75',
    series: 'BSD',
    type: 'Standard / T / SFC',
    powerKw: '37 kW',
    powerHp: '50 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '4.20 – 7.00 m³/min',
    flowCfm: '148 – 247 cfm',
    soundDb: '69 dB(A)',
    dimensions: '1590 × 1030 × 1700 mm',
    weightKg: '1,010 kg',
  },
  {
    model: 'BSD 85',
    series: 'BSD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '45 kW',
    powerHp: '60 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '5.10 – 8.25 m³/min',
    flowCfm: '180 – 291 cfm',
    soundDb: '70 dB(A)',
    dimensions: '1590 × 1030 × 1700 mm',
    weightKg: '1,080 kg',
  },
  {
    model: 'CSD 85',
    series: 'CSD',
    type: 'Standard / T / SFC',
    powerKw: '45 kW',
    powerHp: '60 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '5.50 – 8.50 m³/min',
    flowCfm: '194 – 300 cfm',
    soundDb: '69 dB(A)',
    dimensions: '1760 × 1110 × 1900 mm',
    weightKg: '1,320 kg',
  },
  {
    model: 'CSD 105',
    series: 'CSD',
    type: 'Standard / T / SFC',
    powerKw: '55 kW',
    powerHp: '75 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '6.80 – 10.50 m³/min',
    flowCfm: '240 – 371 cfm',
    soundDb: '71 dB(A)',
    dimensions: '1760 × 1110 × 1900 mm',
    weightKg: '1,450 kg',
  },
  {
    model: 'CSD 125',
    series: 'CSD',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '75 kW',
    powerHp: '100 hp',
    pressureBar: '7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '8.40 – 13.20 m³/min',
    flowCfm: '297 – 466 cfm',
    soundDb: '72 dB(A)',
    dimensions: '1760 × 1110 × 1900 mm',
    weightKg: '1,580 kg',
  },
  {
    model: 'CSDX 140',
    series: 'CSDX',
    type: 'Standard / T / SFC',
    powerKw: '75 – 90 kW',
    powerHp: '100 – 125 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '8.90 – 16.10 m³/min',
    flowCfm: '314 – 568 cfm',
    soundDb: '73 dB(A)',
    dimensions: '1980 × 1240 × 1950 mm',
    weightKg: '1,950 kg',
  },
  {
    model: 'CSDX 165',
    series: 'CSDX',
    type: 'Standard / T / SFC / T SFC',
    powerKw: '90 – 110 kW',
    powerHp: '125 – 150 hp',
    pressureBar: '5.5 / 7.5 / 8.5 / 10 / 12 / 15 bar',
    flowM3Min: '10.20 – 20.50 m³/min',
    flowCfm: '360 – 724 cfm',
    soundDb: '74 dB(A)',
    dimensions: '1980 × 1240 × 1950 mm',
    weightKg: '2,200 kg',
  },
];

export default function KaeserMidSizedClient() {
  const [filterCardCategory, setFilterCardCategory] = useState<string>('all');
  const [filterSeries, setFilterSeries] = useState<string>('all');

  const filteredCards =
    filterCardCategory === 'all'
      ? MID_SIZED_7_CARDS
      : MID_SIZED_7_CARDS.filter((c) => c.category === filterCardCategory);

  const filteredModels =
    filterSeries === 'all'
      ? MID_SIZED_MODELS_MATRIX
      : MID_SIZED_MODELS_MATRIX.filter((m) => m.series.toLowerCase() === filterSeries.toLowerCase());

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* ── Breadcrumb Navigation ──────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Products', href: '/products' },
          { label: 'Kaeser Kompressoren', href: '/kaeser' },
          { label: 'Mid-sized rotary screw compressors from 18.5 to 110 kW' },
        ]}
      />

      {/* ── Official Kaeser Header / Hero (Centered Desktop & Mobile) ── */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-10 sm:py-14 border-b border-stone-200/90 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent_60%)] pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight mb-3 text-center">
              Mid-sized rotary screw compressors from 18.5 to 110 kW
            </h1>

            {/* Sub-headline / Lead */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl mx-auto text-center">
              Mid-sized rotary screw compressors from KAESER provide everything you require for an efficient compressed air supply with minimal space requirement, 1:1 direct drive, and maximum reliability.
            </p>

            {/* Overview subtitle & CTA buttons */}
            <div className="pt-3 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-center gap-4 text-center w-full">
              <span className="text-xs sm:text-sm font-semibold text-slate-700 text-center">
                An overview of our mid-sized rotary screw compressors (7 models &amp; configurations)
              </span>

              <div className="flex items-center justify-center gap-3">
                <Button
                  href="/contact?product=Kaeser%20Mid-Sized%20Rotary%20Screw%20Compressors"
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
              <span className="text-sm sm:text-base font-bold text-navy font-heading">18.5 to 110 kW</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Flow Rate (FAD)</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">2.09 – 20.50 m³/min</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Drive System</span>
              <span className="text-sm sm:text-base font-bold text-navy font-heading">Loss-Free 1:1 Direct Drive</span>
            </div>
            <div className="p-2">
              <span className="text-[11px] text-slate-500 block uppercase font-semibold">Motor Efficiency</span>
              <span className="text-sm sm:text-base font-bold text-amber-600 font-heading">IE4 / IE5 Ultra-Premium</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 7 Cards Section (Styled exactly like Compact Image 2) ── */}
      <section className="py-12 bg-slate-50">
        <Container>
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All 7 Configurations' },
              { id: 'asd', label: 'ASD Series (Cards 1 – 3)' },
              { id: 'bsd', label: 'BSD Series (Cards 4 – 5)' },
              { id: 'csd', label: 'CSD & CSDX (Cards 6 – 7)' },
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

      {/* ── Complete Models Specifications Table ────── */}
      <section className="py-14 bg-white border-t border-b border-gray-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy">
              Mid-Sized Model Matrix (ASD • BSD • CSD • CSDX)
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Comprehensive technical metrics across 12 standard, refrigerated dryer (T), and frequency-controlled (SFC) variants.
            </p>
          </div>

          {/* Table Series Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {['all', 'ASD', 'BSD', 'CSD', 'CSDX'].map((series) => (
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
            Need Guidance Choosing Your Kaeser Mid-Sized Compressor?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed max-w-2xl mx-auto">
            Our certified compressed air engineers help calculate your exact CFM requirement, evaluate pressure dew point targets, and recommend the optimal ASD, BSD, or CSD/CSDX direct-drive model for lowest lifecycle cost.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Button
              href="/contact?product=Kaeser%20Mid-Sized%20Rotary%20Screw%20Compressors"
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
