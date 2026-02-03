import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import DestinationCard from "@/components/DestinationCard";
import { Destination } from "@/types";
import api from "@/utils/api";

const SearchPage: React.FC = () => {
  const [results, setResults] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get<{ destinations: Destination[] }>(
        `/api/search?query=${encodeURIComponent(query)}`
      );
      setResults(res.data.destinations);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch search results. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center">Loading results...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && results.length === 0 && (
        <p className="text-center text-gray-500">No destinations found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {results.map((dest) => (
          <DestinationCard key={dest._id} destination={dest} />
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
