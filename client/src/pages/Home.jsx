import { SHOP_NAME } from "@/lib/config";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        👗 {SHOP_NAME}
      </h1>
      <p className="text-gray-600 dark:text-gray-300">
        Your destination for trendy outfits and boutique styles 💖
      </p>
      <Button>Explore Collection</Button>
    </div>
  );
}
