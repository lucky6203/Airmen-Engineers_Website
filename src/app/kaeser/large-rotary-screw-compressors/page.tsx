import type { Metadata } from 'next';
import KaeserLargeClient from '@/components/products/KaeserLargeClient';

export const metadata: Metadata = {
  title: 'Kaeser Large Rotary Screw Compressors (75 to 515 kW) | Airmen Engineers',
  description:
    'Explore the German-engineered Kaeser large rotary screw compressors from 75 to 515 kW. Featuring the DSD, DSDX, ESD, FSD, and HSD dual-system series with 1:1 direct drive, SIGMA PROFILE rotors, and SIGMA CONTROL 2.',
  keywords: [
    'Kaeser large rotary screw compressors',
    'Kaeser DSD',
    'Kaeser DSDX',
    'Kaeser ESD',
    'Kaeser FSD',
    'Kaeser HSD dual compressor',
    '75 to 515 kW screw compressor',
    'SIGMA PROFILE',
    'IE4 motor',
    'dual-system compressor',
    'Airmen Engineers',
    'Kaeser dealer India',
  ],
};

export default function KaeserLargePage() {
  return <KaeserLargeClient />;
}
