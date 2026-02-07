export interface Motorbike {
  id: number;
  name: string;
  type: string;
  price: number;
  image: string;
  features: string[];
}

export const motorbikes: Motorbike[] = [
  {
    id: 1,
    name: "Honda PCX 160",
    type: "Scooter",
    price: 25,
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500&h=350&fit=crop",
    features: ["Automatic", "Fuel Efficient", "Comfortable"]
  },
  {
    id: 2,
    name: "Yamaha NMAX",
    type: "Scooter",
    price: 28,
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&h=350&fit=crop",
    features: ["Automatic", "Sporty Design", "ABS"]
  },
  {
    id: 3,
    name: "Honda Click 160",
    type: "Scooter",
    price: 22,
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=500&h=350&fit=crop",
    features: ["Automatic", "Lightweight", "Easy to Ride"]
  },
  {
    id: 4,
    name: "Kawasaki Ninja 400",
    type: "Sport",
    price: 65,
    image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=500&h=350&fit=crop",
    features: ["Manual", "High Performance", "Sport Bike"]
  },
  {
    id: 5,
    name: "Honda CB650R",
    type: "Naked",
    price: 70,
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&h=350&fit=crop",
    features: ["Manual", "Powerful Engine", "Modern Design"]
  },
  {
    id: 6,
    name: "Yamaha MT-07",
    type: "Naked",
    price: 68,
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&h=350&fit=crop",
    features: ["Manual", "Agile", "Street Fighter"]
  }
];
