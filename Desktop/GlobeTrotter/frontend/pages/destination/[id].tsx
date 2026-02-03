import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "@/utils/api";
import { Destination } from "@/types";
import BookingForm from "@/components/BookingForm";
import { formatCurrency } from "@/utils/format";

const DestinationDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchDestination = async () => {
      try {
        setLoading(true);
        const res = await api.get<Destination>(`/api/destinations/${id}`);
        setDestination(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load destination.");
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!destination) return <p>Destination not found.</p>;

  return (
    <div className="max-w-3xl mx-auto my-10">
      <img
        src={destination.imageUrl || "/images/default.jpg"}
        alt={destination.name}
        className="w-full h-96 object-cover rounded-lg shadow"
      />
      <h1 className="text-3xl font-bold mt-4">{destination.name}</h1>
      <p className="text-gray-600 mt-2">{destination.location}</p>
      <p className="text-blue-600 font-semibold mt-2">
        {formatCurrency(destination.price)}
      </p>
      <p className="mt-4">{destination.description}</p>

      <div className="mt-6">
        <BookingForm
          destinationId={destination._id}
          onBookingSuccess={() => setSuccess("Booking successful!")}
        />
        {success && <p className="text-green-500 mt-2">{success}</p>}
      </div>
    </div>
  );
};

export default DestinationDetail;
