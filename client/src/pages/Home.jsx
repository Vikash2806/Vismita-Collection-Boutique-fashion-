import { useEffect, useState, useRef } from "react";
import DressCard from "@/components/DressCard";
import DressModal from "@/components/DressModal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [selectedDress, setSelectedDress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dresses, setDresses] = useState([]);
  const collectionRef = useRef(null);

  // Scroll to Featured Collection
  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setDresses([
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
        {
          id: 3,
          name: "Golden Party Lehenga",
          price: 3299,
          images: ["/images/gold1.jpg", "/images/gold2.jpg"],
          qr: "/images/qr.png",
        },
        {
          id: 4,
          name: "Silky Pink Dress",
          price: 2799,
          images: ["/images/pink1.jpg", "/images/pink2.jpg"],
          qr: "/images/qr.png",
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row justify-between items-center px-8 py-16 md:py-24">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-800 dark:text-white">
            Discover <span className="text-pink-600">Elegance</span> in Every Stitch ✨
          </h2>
          <p className="text-gray-500 mt-4 text-lg dark:text-gray-300">
            Handpicked designs that redefine beauty and grace — explore the new collection today.
          </p>
          <Button
            onClick={scrollToCollection} 
            className="mt-6 bg-gradient-to-r from-pink-500 to-blue-600 text-white px-6 py-2 rounded-full hover:scale-105 transition-transform shadow-lg"
          >
            Explore Collection
          </Button>
        </div>
        <div className="md:w-1/2 mb-10 md:mb-0 flex justify-center">
          <img
            src="/images/hero-fashion.svg"
            alt="Fashion Illustration"
            className="w-[80%] max-w-md animate-float"
          />
        </div>
      </section>

      {/* Dress Grid */}
      <section ref={collectionRef} className="px-8 pb-20">
        <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800 dark:text-gray-200">
          ✨ Our Featured Collection ✨
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 overflow-y-auto max-h-[80vh] pb-6">
          {loading
            ? Array(4)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="w-full h-80 rounded-xl" />
                ))
            : dresses.map((dress) => (
                <DressCard key={dress.id} dress={dress} onClick={setSelectedDress} />
              ))}
        </div>
      </section>

      {selectedDress && (
        <DressModal dress={selectedDress} onClose={() => setSelectedDress(null)} />
      )}
    </div>
  );
}
