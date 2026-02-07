import { Motorbike } from '../data/motorbikes';

export default function MotorbikeCard({ bike }: { bike: Motorbike }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
      <img src={bike.image} alt={bike.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{bike.name}</h3>
          <span className="bg-accent text-white px-3 py-1 rounded-full text-sm">{bike.type}</span>
        </div>
        <div className="mb-4">
          {bike.features.map((feature, index) => (
            <span key={index} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mr-2 mb-2">
              {feature}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <div>
            <span className="text-3xl font-bold text-primary">${bike.price}</span>
            <span className="text-gray-600">/day</span>
          </div>
          <button className="bg-secondary hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
