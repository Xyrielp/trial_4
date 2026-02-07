import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JB & L Motorbike Rental - Premium Bike Rentals',
  description: 'Rent premium motorbikes for your perfect journey. Wide selection of scooters and sport bikes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
