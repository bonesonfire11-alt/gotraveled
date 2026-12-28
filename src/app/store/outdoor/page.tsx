import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Outdoor & Adventure Travel Gear | GoTraveled Store',
  description: 'Shop outdoor travel gear: hiking backpacks, trekking poles, water bottles, and adventure essentials.',
};

export default function OutdoorPage() {
  return (
    <CategoryPage
      title="Outdoor & Adventure Gear"
      subtitle="Best-selling gear for hikers, campers, and outdoor explorers"
      category="outdoor"
      guideTitle="Adventure-Ready in Minutes"
      guideTips={[
        { title: 'Packable Everything', body: 'A packable daypack folds into its own pocket - carry it empty and deploy it for day trips.' },
        { title: 'Hydration First', body: 'Insulated bottles keep water cold for 24+ hours. Hydration packs let you sip hands-free on trails.' },
        { title: 'Save Your Knees', body: 'Trekking poles reduce impact on knees by up to 25% on descents - worth it on any serious hike.' },
      ]}
    />
  );
}
