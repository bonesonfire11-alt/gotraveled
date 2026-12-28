import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Best Travel Luggage & Suitcases 2026 | GoTraveled Store',
  description: 'Shop top-rated luggage, carry-ons, and suitcases. From hardside to softside, find the perfect travel bag for your next trip.',
};

export default function LuggagePage() {
  return (
    <CategoryPage
      title="Luggage & Suitcases"
      subtitle="Best-selling luggage from top brands - durable, stylish, and travel-tested"
      category="luggage"
      guideTitle="How to Choose the Right Luggage"
      guideTips={[
        { title: 'Size Matters', body: 'Carry-on (22") for short trips, checked (26-28") for longer journeys. Check airline restrictions.' },
        { title: 'Hard vs Soft', body: 'Hardside protects fragiles better. Softside is lighter and more flexible for packing.' },
        { title: 'Wheel Type', body: 'Spinner wheels (4-wheel) rotate 360°. Inline wheels (2-wheel) are more stable on uneven surfaces.' },
      ]}
    />
  );
}
