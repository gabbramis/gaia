import type { Metadata } from 'next';
import { AccessPortal } from '@/components/access/AccessPortal';

export const metadata: Metadata = {
  title: 'Access Portal',
  description: 'Portal de accesos de Gaia Studio.',
  robots: { index: false, follow: false },
};

export default function AccessPage() {
  return <AccessPortal />;
}
