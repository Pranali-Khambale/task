import { useEffect, useMemo, useState } from "react";
import { fetchCustomers } from "../services/customerService";

export function useCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",// make acesnding
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchCustomers(statusFilter)
      .then((data) => {
        setCustomers(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const filteredAndSorted = useMemo(() => {
    let result = customers.filter((c) =>
      Object.values(c).join(" ").toLowerCase().includes(search.toLowerCase()),
    );

    result.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [customers, search, sortConfig]);

  return {
    customers: filteredAndSorted,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortConfig,
    handleSort,
    loading,
    error,
  };
}
