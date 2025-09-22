import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-orange-600 text-center mb-10">
      Discover Street Food Delights
    </h1>
    <p className="text-lg text-gray-700 text-center mb-16">
      Join us on a journey to explore the most delicious and authentic street food around the globe.
    </p>

    <div className="grid md:grid-cols-2 gap-10">
      <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <Image src="/tacos.jpg" alt="Tacos" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Mexican Tacos</h2>
        <p className="text-gray-600">
          Fresh, spicy, and loaded with authentic flavors from the streets of Mexico.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <Image src="/noodles.jpg" alt="Noodles" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Asian Noodles</h2>
        <p className="text-gray-600">
          A warm bowl of stir-fried noodles inspired by bustling Asian night markets.
        </p>
      </div>
    </div>
  </main>
);

export default Home;

