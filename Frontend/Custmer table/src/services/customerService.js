const BASE_URL = "http://localhost:5000/api";

export async function fetchCustomers(status = "All") {
  const url =
    status === "All"
      ? `${BASE_URL}/customers`
      : `${BASE_URL}/customers?status=${status}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch customers"); //hello
  return res.json();
}
