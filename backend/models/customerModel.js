const STATUSES = ["Active", "Inactive", "Pending"];

// DummyJSON has no "status" field, so we derive one deterministically
// based on user id — replace this with real logic if you have a DB.
export async function getAllCustomers() {
  const res = await fetch("https://dummyjson.com/users?limit=20");
  const data = await res.json();

  return data.users.map((u) => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    email: u.email,
    city: u.address?.city || "N/A",
    status: STATUSES[u.id % STATUSES.length],
  }));
}
