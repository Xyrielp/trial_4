import Header from './components/Header';
import Hero from './components/Hero';
import MotorbikeList from './components/MotorbikeList';
import Guidelines from './components/Guidelines';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <MotorbikeList />
      <Guidelines />
      <Footer />
    </main>
  );
}
