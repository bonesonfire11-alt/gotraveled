import { FaShieldAlt, FaAward, FaHeadset, FaStar } from 'react-icons/fa';

const TrustBadges = () => {
  const badges = [
    {
      icon: FaShieldAlt,
      title: 'Secure Booking',
      description: 'SSL encrypted transactions',
    },
    {
      icon: FaAward,
      title: 'Best Price Guarantee',
      description: 'Find a lower price? We refund the difference',
    },
    {
      icon: FaStar,
      title: '4.8/5 Rating',
      description: 'Based on 50,000+ reviews',
    },
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Real humans, always here to help',
    },
  ];

  return (
    <section className="py-14 bg-cream border-b border-ink/5">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className={`flex items-start gap-4 lg:px-8 ${
                  index > 0 ? 'lg:border-l lg:border-ink/10' : ''
                }`}
              >
                <Icon className="text-2xl text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-ink text-[15px] mb-1 font-sans">{badge.title}</h3>
                  <p className="text-sm text-ink/50 leading-snug">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Partner Logos */}
        <div className="mt-14 pt-8 border-t border-ink/10">
          <p className="text-center text-[11px] uppercase tracking-[0.22em] text-ink/40 font-semibold mb-6">
            Powered by leading travel providers
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
            <div className="text-ink/30 font-bold text-lg">Aviasales</div>
            <div className="text-ink/30 font-bold text-lg">Hotellook</div>
            <div className="text-ink/30 font-bold text-lg">KiwiTaxi</div>
            <div className="text-ink/30 font-bold text-lg">DiscoverCars</div>
            <div className="text-ink/30 font-bold text-lg">Travelpayouts</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
