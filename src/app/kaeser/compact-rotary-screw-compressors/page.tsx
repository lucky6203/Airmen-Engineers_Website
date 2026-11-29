import type { Metadata } from 'next';
import KaeserCompactClient from '@/components/products/KaeserCompactClient';

export const metadata: Metadata = {
  title: 'Kaeser Compact Rotary Screw Compressors (Up to 22 kW) | Airmen Engineers',
  description:
    'Pure efficiency with minimal space requirement. Explore 11 models of Kaeser compact rotary screw compressors up to 22 kW: Standard SXC packages, Premium AIRCENTER stations, and belt-drive SX, SM, SK, and ASK series.',
  keywords: [
    'Kaeser compact rotary screw compressors',
    'Kaeser SXC',
    'Kaeser AIRCENTER',
    'Kaeser SX',
    'Kaeser SM',
    'Kaeser SK',
    'Kaeser ASK',
    'rotary screw compressor up to 22 kW',
    'Airmen Engineers',
    'Kaeser dealer India',
  ],
};

export default function KaeserCompactPage() {
  return <KaeserCompactClient />;
}
