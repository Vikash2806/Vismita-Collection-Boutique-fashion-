import { useState } from "react";
import { CONTACT } from "@/lib/config";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useSwipeable } from "react-swipeable";

export default function DressModal({ dress, onClose }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % (dress?.images?.length || 1));
  const prev = () => setIndex((i) => (i - 1 + (dress?.images?.length || 1)) % (dress?.images?.length || 1));
  const handlers = useSwipeable({ onSwipedLeft: next, onSwipedRight: prev });

  if (!dress) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        {...handlers}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-xl max-w-lg w-full relative"
      >
        <button
        onClick={(e) => {
            e.stopPropagation(); // stop click from bubbling
            onClose();
        }}
        className="absolute right-3 top-3 p-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:scale-110 transition-transform z-50"
        >
        <X className="text-gray-700 dark:text-white" />
        </button>

        <div className="relative">
          <img
            src={dress.images[index]}
            alt={dress.name}
            className="w-full h-80 object-cover rounded-t-2xl"
          />
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-1">
            <ChevronLeft />
          </button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-1">
            <ChevronRight />
          </button>
        </div>

        <div className="p-5 text-center">
          <h2 className="text-xl font-semibold">{dress.name}</h2>
          <p className="text-pink-600 font-bold mt-1">₹{dress.price}</p>

          <img
            src={dress.qr}
            alt="QR to order"
            className="mx-auto my-4 w-40 h-40"
          />

          <div className="flex justify-center gap-3">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              className="text-white bg-green-500 px-4 py-2 rounded-lg"
            >
              WhatsApp
            </a>
            <a
              href={CONTACT.instagram}
              target="_blank"
              className="text-white bg-pink-500 px-4 py-2 rounded-lg"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
