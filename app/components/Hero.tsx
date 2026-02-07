export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-primary to-accent text-white py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Ride Your Dream Motorbike
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Premium motorbike rentals for your perfect journey
        </p>
        <a 
          href="#bikes" 
          className="inline-block bg-secondary hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105"
        >
          Browse Motorbikes
        </a>
      </div>
    </section>
  );
}
