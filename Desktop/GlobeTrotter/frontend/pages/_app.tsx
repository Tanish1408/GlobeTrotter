import type { AppProps } from "next/app";
import "../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 md:px-10 lg:px-20">
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
}

export default MyApp;
