'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaPlane, FaHotel, FaCar, FaTaxi } from 'react-icons/fa';
import FlightSearchForm from './search/FlightSearchForm';
import HotelSearchForm from './search/HotelSearchForm';
import CarSearchForm from './search/CarSearchForm';
import TransferSearchForm from './search/TransferSearchForm';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('flights');

  const tabs = [
    { id: 'flights', name: 'Flights', icon: FaPlane },
    { id: 'hotels', name: 'Hotels', icon: FaHotel },
    { id: 'cars', name: 'Cars', icon: FaCar },
    { id: 'transfers', name: 'Transfers', icon: FaTaxi },
  ];

  return (
    <section className="relative text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
          alt="Travel Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink/85"></div>
      </div>

      <div className="relative container-custom pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Hero Title */}
        <div className="text-center mb-12">
          <p className="eyebrow !text-accent mb-5">Flights &middot; Hotels &middot; Cars &middot; Transfers</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 leading-[1.05] max-w-4xl mx-auto">
            Travel far,<br className="hidden md:block" /> pay <em className="italic text-accent">less</em>.
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Compare millions of flights, hotels and car rentals from hundreds of travel sites — and book the best deal in minutes.
          </p>
        </div>

        {/* Search Widget Container */}
        <div className="max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="flex bg-sand/60 p-1.5 gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-3.5 px-4 font-semibold text-sm md:text-base rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-white text-ink shadow-sm'
                        : 'text-ink/50 hover:text-ink'
                    }`}
                  >
                    <Icon className="text-lg md:text-xl" />
                    <span className="hidden sm:inline">{tab.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-6 md:p-8">
              {activeTab === 'flights' && <FlightSearchForm />}
              {activeTab === 'hotels' && <HotelSearchForm />}
              {activeTab === 'cars' && <CarSearchForm />}
              {activeTab === 'transfers' && <TransferSearchForm />}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-10 flex items-center justify-center gap-8 md:gap-14 text-center">
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-display">500+</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-1">Airlines</p>
            </div>
            <div className="w-px h-10 bg-white/15"></div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-display">1M+</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-1">Hotels</p>
            </div>
            <div className="w-px h-10 bg-white/15"></div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-display">190</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-1">Countries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
