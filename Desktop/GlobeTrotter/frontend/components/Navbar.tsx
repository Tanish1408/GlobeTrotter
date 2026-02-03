import Link from "next/link";
import { useRouter } from "next/router";
import { getToken, removeToken } from "../utils/auth";
import { useEffect, useState } from "react";

const Navbar = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const handleLogout = () => {
    removeToken();
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-blue-600">
        🌍 GlobeTrotter
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/search" className="hover:text-blue-500 font-medium">
          Search
        </Link>
        {isLoggedIn ? (
          <>
            <Link href="/bookings" className="hover:text-blue-500 font-medium">
              My Bookings
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:text-blue-500 font-medium">
              Login
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
