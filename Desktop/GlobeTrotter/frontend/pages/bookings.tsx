import { useEffect, useState } from "react";
import api from "@/utils/api";
import { Booking, Destination } from "@/types";
import { formatDate, formatCurrency } from "@/utils/format";

interface BookingWithDestination extends Booking {
  destination: Destination;
}

const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<BookingWithDestination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const res = await api.get<{ bookings: BookingWithDestination[] }>(
          "/api/bookings"
        );
        setBookings(res.data.bookings);
      } catch (err) {
        console.error(err);
        setError("Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <p>Loading bookings...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (bookings.length === 0) return <p>You have no bookings yet.</p>;

  return (
    <div className="max-w-4xl mx-auto my-10">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="border p-4 rounded shadow hover:shadow-lg transition"
          >
            <h2 className="font-bold text-xl">{b.destination.name}</h2>
            <p className="text-gray-600">{b.destination.location}</p>
            <p className="text-blue-600 font-semibold">
              {formatCurrency(b.destination.price)}
            </p>
            <p>Date of Visit: {formatDate(b.date)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingsPage;
