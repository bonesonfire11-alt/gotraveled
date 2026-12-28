import type { Metadata } from 'next';
import TourDestinationPage from '@/components/TourDestinationPage';
import { getTourDestination } from '@/data/tour-destinations';
import { notFound } from 'next/navigation';

const d = getTourDestination('corbett');

export const metadata: Metadata = {
  title: (d?.title || 'corbett') + ' | GoTraveled',
  description: d?.description || '',
};

export default function Page() {
  if (!d) notFound();
  return <TourDestinationPage d={d} />;
}
