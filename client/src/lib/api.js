const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getDresses() {
  const res = await fetch(`${API_URL}/dresses`);
  return res.json();
}

export async function addDress(data) {
  const res = await fetch(`${API_URL}/dresses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateDress(id, data) {
  const res = await fetch(`${API_URL}/dresses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteDress(id) {
  const res = await fetch(`${API_URL}/dresses/${id}`, {
    method: "DELETE",
  });
  return res.json();
}
