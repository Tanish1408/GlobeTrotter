import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Booking = {
  _id: string;
  destination: {
    name: string;
    city: string;
    country: string;
  };
  date: string;
};

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API}/api/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchBookings();
  }, []);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4 mt-10">
        <h1 className="text-3xl font-bold mb-4">Your Bookings</h1>
        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>You have no bookings yet.</p>
        ) : (
          <ul className="space-y-4">
            {bookings.map((b) => (
              <li key={b._id} className="border p-4 rounded shadow">
                <h2 className="text-xl font-semibold">{b.destination.name}</h2>
                <p>
                  {b.destination.city}, {b.destination.country}
                </p>
                <p className="text-gray-500">Date: {new Date(b.date).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Footer />
    </>
  );
}
