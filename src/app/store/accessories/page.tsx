import type { Metadata } from 'next';
import CategoryPage from '@/components/store/CategoryPage';

export const metadata: Metadata = {
  title: 'Travel Accessories & Organizers | GoTraveled Store',
  description: 'Shop essential travel accessories: packing cubes, toiletry bags, travel wallets, and organization essentials.',
};

export default function AccessoriesPage() {
  return (
    <CategoryPage
      title="Travel Accessories & Organizers"
      subtitle="Best-selling organizers and accessories that make packing effortless"
      category="accessories"
      guideTitle="Pack Like a Pro"
      guideTips={[
        { title: 'Compression Cubes', body: 'Compression packing cubes squeeze out air and can fit up to 30% more in the same suitcase.' },
        { title: 'TSA Liquids Rule', body: 'Liquids in carry-on must be 3.4oz (100ml) or less inside a single quart-size clear bag.' },
        { title: 'Protect Your Documents', body: 'An RFID-blocking wallet keeps passport and cards safe from electronic pickpocketing.' },
      ]}
    />
  );
}
