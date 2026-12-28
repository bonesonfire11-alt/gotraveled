import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Travel Comfort & Sleep Essentials | GoTraveled Store',
  description: 'Shop travel comfort gear: neck pillows, sleep masks, earplugs, footrests, and blankets for better rest on planes.',
};

export default function ComfortPage() {
  return (
    <CategoryPage
      title="Comfort & Sleep Essentials"
      subtitle="Best-selling comfort gear for sleeping on planes, trains, and airports"
      category="comfort"
      guideTitle="Actually Sleep on a Plane"
      guideTips={[
        { title: 'Block Light AND Sound', body: 'Combining a contoured eye mask with foam earplugs is the closest you\'ll get to a bed at 35,000 feet.' },
        { title: 'Neck Support Matters', body: 'Memory foam pillows hold their shape all flight - inflatable ones save space but offer less support.' },
        { title: 'Elevate Your Feet', body: 'An inflatable footrest turns economy into a makeshift recliner, especially on overnight flights.' },
      ]}
    />
  );
}
