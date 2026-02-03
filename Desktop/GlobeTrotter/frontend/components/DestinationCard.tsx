import Link from "next/link";
import { Destination } from "@/types";
import { formatCurrency } from "@/utils/format";

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img
        src={destination.imageUrl || "/images/default.jpg"}
        alt={destination.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{destination.name}</h2>
        <p className="text-gray-600 mb-2">{destination.location}</p>
        <p className="text-blue-600 font-semibold mb-2">
          {formatCurrency(destination.price)}
        </p>
        <Link
          href={`/destination/${destination._id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;
