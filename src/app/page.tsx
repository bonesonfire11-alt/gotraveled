import Hero from '@/components/Hero';
import PopularDestinations from '@/components/PopularDestinations';
import FlightDealsWidget from '@/components/widgets/FlightDealsWidget';
import HotelWidget from '@/components/widgets/HotelWidget';
import TaxiWidget from '@/components/widgets/TaxiWidget';
import Newsletter from '@/components/Newsletter';
import BlogSection from '@/components/BlogSection';
import TrustBadges from '@/components/TrustBadges';

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Popular Destinations */}
      <section className="py-20 bg-cream">
        <PopularDestinations />
      </section>

      {/* Cheap Flight Deals */}
      <section className="py-20 bg-sand">
        <div className="container-custom">
          <p className="eyebrow text-center mb-3">Today&apos;s best fares</p>
          <h2 className="section-title text-center">Cheap Flight Deals</h2>
          <p className="section-subtitle text-center">
            Live prices from hundreds of airlines — updated daily
          </p>
          <FlightDealsWidget />
        </div>
      </section>

      {/* Best Hotels */}
      <section className="py-20 bg-cream">
        <div className="container-custom">
          <p className="eyebrow text-center mb-3">Handpicked stays</p>
          <h2 className="section-title text-center">Find the Best Hotels</h2>
          <p className="section-subtitle text-center">
            Search and compare over a million hotels at the best prices
          </p>
          <HotelWidget />
        </div>
      </section>

      {/* Airport Transfers */}
      <section className="py-20 bg-sand">
        <div className="container-custom">
          <p className="eyebrow text-center mb-3">Door to door</p>
          <h2 className="section-title text-center">Airport Transfers</h2>
          <p className="section-subtitle text-center">
            Reliable, fixed-price airport transfers worldwide
          </p>
          <TaxiWidget />
        </div>
      </section>

      {/* Travel Blog */}
      <section className="py-20 bg-cream">
        <BlogSection />
      </section>

      {/* Newsletter */}
      <section className="relative py-24 overflow-hidden bg-ink">
        <div className="relative">
          <Newsletter />
        </div>
      </section>
    </div>
  );
}
