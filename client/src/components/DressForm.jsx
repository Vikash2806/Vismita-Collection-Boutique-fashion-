import { useState } from "react";

export default function DressForm({ onSave }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);
  const [qr, setQr] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || images.length === 0 || !qr) {
      alert("Please fill all fields!");
      return;
    }

    const newDress = {
      id: Date.now(),
      name,
      price: parseFloat(price),
      images,
      qr,
    };

    onSave(newDress);
    setName("");
    setPrice("");
    setImages([]);
    setQr("");
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setImages(urls);
  };

  const handleQrChange = (e) => {
    const file = e.target.files[0];
    if (file) setQr(URL.createObjectURL(file));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4">Add New Dress</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Dress name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded-lg dark:bg-gray-700 dark:text-white"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded-lg dark:bg-gray-700 dark:text-white"
        />

        <div>
          <label className="block text-sm mb-1">Upload Dress Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="border p-2 rounded-lg w-full dark:bg-gray-700"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Upload QR Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleQrChange}
            className="border p-2 rounded-lg w-full dark:bg-gray-700"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
      >
        Add Dress
      </button>
    </form>
  );
}
