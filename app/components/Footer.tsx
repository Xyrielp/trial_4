export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary">JB & L Motorbike Rental</h3>
            <p className="text-gray-300">Your trusted partner for premium motorbike rentals</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📞 Phone: +1 (555) 123-4567</li>
              <li>📧 Email: info@jblmotorbike.com</li>
              <li>📍 Address: 123 Rental Street, City</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Business Hours</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 5:00 PM</li>
              <li>Sunday: 10:00 AM - 4:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2024 JB & L Motorbike Rental. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
