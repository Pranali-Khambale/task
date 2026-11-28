import CustomerTable from "./components/CustomerTable";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Customer List
        </h1>
        <CustomerTable />   
      </div>
    </div>
  );
}
