import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Travel Health & Safety Essentials | GoTraveled Store',
  description: 'Shop travel health essentials: compression socks, first aid kits, sunscreen, and wellness gear for safe travel.',
};

export default function HealthPage() {
  return (
    <CategoryPage
      title="Travel Health & Safety"
      subtitle="Best-selling health essentials for safe, comfortable travel"
      category="health"
      guideTitle="Stay Healthy on the Road"
      guideTips={[
        { title: 'Beat Leg Swelling', body: 'Compression socks improve circulation on flights over 4 hours and reduce the risk of swelling and DVT.' },
        { title: 'First Aid Basics', body: 'A compact kit handles blisters, cuts, and headaches - far cheaper than buying supplies at tourist prices.' },
        { title: 'Sunscreen Flies Free', body: 'TSA allows liquids up to 3.4oz in carry-on. A 3oz sunscreen tube is the perfect travel size.' },
      ]}
    />
  );
}
