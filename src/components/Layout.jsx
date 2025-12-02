import { Outlet } from "react-router";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ query, setQuery }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar query={query} setQuery={setQuery} />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
