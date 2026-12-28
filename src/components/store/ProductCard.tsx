import Image from 'next/image';
import { FaAmazon, FaStar } from 'react-icons/fa';
import { amazonUrl, type StoreProduct } from '@/data/store-products';

export default function ProductCard({ product }: { product: StoreProduct }) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative h-64 bg-white">
        <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold z-10">
          ⭐ {product.rating}
        </div>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-4"
          unoptimized
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-base text-gray-800 mb-3 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>

        <div className="flex items-center space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
            />
          ))}
          <span className="text-sm text-gray-500 ml-2">
            ({product.reviews.toLocaleString()} reviews)
          </span>
        </div>

        <ul className="text-sm text-gray-600 mb-4 space-y-2">
          {product.features.map((feature, idx) => (
            <li key={idx}>✓ {feature}</li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </div>
          </div>

          <a
            href={amazonUrl(product.asin)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-center"
          >
            <FaAmazon className="inline mr-2 text-xl" />
            Buy on Amazon
          </a>
        </div>
      </div>
    </div>
  );
}
