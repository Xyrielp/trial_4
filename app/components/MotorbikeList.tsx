import { motorbikes } from '../data/motorbikes';
import MotorbikeCard from './MotorbikeCard';

export default function MotorbikeList() {
  return (
    <section id="bikes" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-primary mb-4">Our Motorbikes</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from our premium selection of well-maintained motorbikes
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {motorbikes.map((bike) => (
            <MotorbikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      </div>
    </section>
  );
}
