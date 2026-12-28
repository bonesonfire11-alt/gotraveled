import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Best Travel Electronics & Gadgets 2026 | GoTraveled Store',
  description: 'Shop essential travel electronics: portable chargers, adapters, headphones, trackers and more tech gear for travelers.',
};

export default function ElectronicsPage() {
  return (
    <CategoryPage
      title="Travel Electronics & Gadgets"
      subtitle="Best-selling tech essentials every traveler needs"
      category="electronics"
      guideTitle="Tech Packing Essentials"
      guideTips={[
        { title: 'Power Everywhere', body: 'A 10,000mAh power bank charges most phones twice and is the maximum size some airlines allow in carry-on.' },
        { title: 'One Adapter, Every Country', body: 'A universal adapter with USB-C covers US, EU, UK and AU outlets in a single compact unit.' },
        { title: 'Track Your Bags', body: 'Drop an AirTag in every checked bag - know where your luggage is even when the airline doesn\'t.' },
      ]}
    />
  );
}
