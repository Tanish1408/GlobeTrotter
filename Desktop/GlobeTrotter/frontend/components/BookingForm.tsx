import { useState } from "react";
import api from "@/utils/api";
import { formatDate } from "@/utils/format";

interface BookingFormProps {
  destinationId: string;
  onBookingSuccess: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  destinationId,
  onBookingSuccess,
}) => {
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError("Please select a date.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await api.post("/api/bookings", { destinationId, date });
      onBookingSuccess();
    } catch (err) {
      console.error(err);
      setError("Failed to create booking. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleBooking} className="flex flex-col gap-4">
      <label>
        Select Date:
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border px-3 py-2 rounded w-full mt-1"
        />
      </label>
      {error && <p className="text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {loading ? "Booking..." : "Book Now"}
      </button>
    </form>
  );
};

export default BookingForm;
