export default function Guidelines() {
  const steps = [
    {
      number: "1",
      title: "Choose Your Motorbike",
      description: "Browse our collection and select the perfect bike for your needs"
    },
    {
      number: "2",
      title: "Check Availability",
      description: "Select your rental dates and verify the bike is available"
    },
    {
      number: "3",
      title: "Provide Documents",
      description: "Valid driver's license, ID, and deposit required"
    },
    {
      number: "4",
      title: "Complete Booking",
      description: "Confirm your reservation and make payment"
    },
    {
      number: "5",
      title: "Pick Up & Ride",
      description: "Collect your motorbike and enjoy your journey"
    }
  ];

  const requirements = [
    "Valid motorcycle driver's license",
    "Government-issued ID or passport",
    "Security deposit (refundable)",
    "Minimum age: 21 years old",
    "Helmet provided free of charge"
  ];

  return (
    <section id="guidelines" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-primary mb-4">How to Book</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Follow these simple steps to rent your motorbike
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-lg p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">Requirements</h3>
          <ul className="space-y-3">
            {requirements.map((req, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <svg className="w-6 h-6 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {req}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
