import type { Metadata } from 'next';
import KaeserMidSizedClient from '@/components/products/KaeserMidSizedClient';

export const metadata: Metadata = {
  title: 'Kaeser Mid-Sized Rotary Screw Compressors (18.5 to 110 kW) | Airmen Engineers',
  description:
    'Explore the German-engineered Kaeser mid-sized rotary screw compressors from 18.5 to 110 kW. Featuring the ASD, BSD, CSD, and CSDX series with 1:1 direct drive, SIGMA PROFILE rotors, IE4/IE5 motors, and Electronic Thermal Management (ETM).',
  keywords: [
    'Kaeser mid-sized rotary screw compressors',
    'Kaeser ASD',
    'Kaeser BSD',
    'Kaeser CSD',
    'Kaeser CSDX',
    '18.5 to 110 kW screw compressor',
    'SIGMA PROFILE',
    'IE4 motor',
    'IE5 reluctance motor',
    'Airmen Engineers',
    'Kaeser dealer India',
  ],
};

export default function KaeserMidSizedPage() {
  return <KaeserMidSizedClient />;
}
