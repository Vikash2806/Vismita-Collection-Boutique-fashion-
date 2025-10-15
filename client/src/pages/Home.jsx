import { useState } from "react";
import { SHOP_NAME } from "@/lib/config";
import DressCard from "@/components/DressCard";
import DressModal from "@/components/DressModal";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [selectedDress, setSelectedDress] = useState(null);

  const dresses = [
    {
      id: 1,
      name: "Elegant Red Gown",
      price: 2499,
      images: ["/images/red1.jpg", "/images/red2.jpg", "/images/red3.jpg"],
      qr: "/images/qr.png",
    },
    {
      id: 2,
      name: "Royal Blue Saree",
      price: 1999,
      images: ["/images/blue1.jpg", "/images/blue2.jpg"],
      qr: "/images/qr.png",
    },
    // add more...
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="flex justify-between items-center px-6 py-4 shadow-md bg-white dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-pink-600">{SHOP_NAME}</h1>
        <ThemeToggle />
      </header>

      <section className="text-center py-8">
        <h2 className="text-3xl font-semibold">Discover the New Collection</h2>
        <p className="text-gray-500 mt-2">Elegance that defines you 💫</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 pb-16">
        {dresses.map((dress) => (
          <DressCard key={dress.id} dress={dress} onClick={setSelectedDress} />
        ))}
      </section>

      {selectedDress && (
        <DressModal dress={selectedDress} onClose={() => setSelectedDress(null)} />
      )}

      <footer className="bg-gray-100 dark:bg-gray-800 py-6 text-center text-gray-600 dark:text-gray-300">
        © {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.
      </footer>
    </div>
  );
}
