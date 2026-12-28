import type { TourDestination } from '@/components/TourDestinationPage';
import { kashmirBatch } from '@/data/tour-batch-kashmir';
import { himachalBatch } from '@/data/tour-batch-himachal';
import { uttarakhandBatch } from '@/data/tour-batch-uttarakhand';
import { rajasthanBatch } from '@/data/tour-batch-rajasthan';
import { internationalBatch } from '@/data/tour-batch-international';

export const allTourDestinations: TourDestination[] = [
  ...kashmirBatch,
  ...himachalBatch,
  ...uttarakhandBatch,
  ...rajasthanBatch,
  ...internationalBatch,
];

export function getTourDestination(slug: string): TourDestination | undefined {
  return allTourDestinations.find((d) => d.slug === slug);
}
