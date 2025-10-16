import { useState, useEffect } from "react";
import DressForm from "./DressForm";

export default function AdminDashboard({ onLogout }) {
  const [dresses, setDresses] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("dresses")) || [];
    setDresses(saved);
  }, []);

  const saveToLocal = (newList) => {
    localStorage.setItem("dresses", JSON.stringify(newList));
    setDresses(newList);
  };

  const addDress = (dress) => saveToLocal([...dresses, dress]);
  const deleteDress = (id) => saveToLocal(dresses.filter((d) => d.id !== id));
  const updateDress = (updated) =>
    saveToLocal(dresses.map((d) => (d.id === updated.id ? updated : d)));

  return (
    <div className="max-w-5xl mx-auto p-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pink-600">Admin Dashboard</h1>
        <button
          onClick={onLogout}
          className="bg-gray-300 dark:bg-gray-700 px-3 py-1 rounded-md"
        >
          Logout
        </button>
      </div>

      <DressForm onSave={addDress} />

      <h2 className="text-xl font-semibold mt-8 mb-3">Existing Dresses</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {dresses.map((dress) => (
          <div
            key={dress.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md"
          >
            <img
              src={dress.images[0]}
              alt={dress.name}
              className="w-full h-48 object-cover rounded-md"
            />
            <h3 className="mt-2 text-lg font-semibold">{dress.name}</h3>
            <p className="text-pink-600 font-bold">₹{dress.price}</p>

            <div className="flex justify-between mt-3">
              <button
                onClick={() => deleteDress(dress.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
