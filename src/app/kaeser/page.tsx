// ============================================
// Airmen Engineers — Kaeser Kompressoren Product Page
// Updated per DSD Series Rotary Screw Compressors Brochure
// ============================================

import type { Metadata } from 'next';
import Breadcrumb from '@/components/common/Breadcrumb';
import KaeserClient from '@/components/products/KaeserClient';
import { getProductsByBrand, BRANDS } from '@/data/products';

export const metadata: Metadata = {
  title: 'Kaeser Rotary Screw Compressors — 2.2 to 515 kW | Airmen Engineers',
  description: 'Explore the complete range of German-engineered Kaeser rotary screw compressors from 2.2 to 515 kW. Compact (SX, SM, SK, ASK), Mid-sized (ASD, BSD, CSD, CSDX), and Large (DSD, ESD, FSD, HSD) series with SIGMA PROFILE, IE4/IE5 motors, and up to 96% heat recovery.',
};

export default function KaeserPage() {
  const products = getProductsByBrand('kaeser');
  const brand = BRANDS.kaeser;

  return (
    <>
      <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'Kaeser' }]} />
      <KaeserClient products={products} brand={brand} />
    </>
  );
}

