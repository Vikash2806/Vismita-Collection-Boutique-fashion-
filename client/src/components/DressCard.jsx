import { Card } from "./ui/card";

export default function DressCard({ dress, onClick }) {
  return (
    <Card
      onClick={() => onClick(dress)}
      className="cursor-pointer overflow-hidden hover:scale-105 transition-transform"
    >
      <img
        src={dress.images[0]}
        alt={dress.name}
        className="w-full h-64 object-cover"
      />
      <div className="p-4 text-center">
        <h3 className="font-semibold text-lg">{dress.name}</h3>
        <p className="text-pink-600 font-bold mt-1">₹{dress.price}</p>
      </div>
    </Card>
  );
}
