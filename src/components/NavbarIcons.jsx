// src/components/NavbarIcons.jsx
import { memo, useState } from "react";
import { Search, User, ShoppingCart } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./helper/useAuth.js";
import { useCart } from "./helper/useCart.js";

function NavbarIcons({ query, setQuery }) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const { token, customerName } = useAuth();
  const{cartItems} = useCart();

  const handleSearch = () => {
    if (query.trim() !== "") navigate("/search");
  };

  return (
    <div className="flex items-center gap-3">
      {/* Search */}
      <div
        className={`flex items-center rounded-2xl overflow-hidden transition-all duration-500 ease-in-out
          ${expanded ? "w-64 bg-gray-100" : "w-10 bg-gray-100"}`}
      >
        <div
          className="flex items-center justify-center h-10 w-10 cursor-pointer shrink-0"
          onClick={() => setExpanded(!expanded)}
        >
          <Search className="h-5 w-5 text-black" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search products..."
          className={`text-gray-800 px-2 outline-none flex-1 transition-all duration-500 ease-in-out
          ${expanded ? "opacity-100 w-full" : "opacity-0 w-0"}`}
        />
      </div>

      {/* Sign in / Profile */}
      {!token ? (
        <button
          onClick={() => navigate("/signin")}
          className="text-gray-700 hover:underline underline-offset-4 hover:text-black font-medium"
        >
          Sign In
        </button>
      ) : (
        <Link to="/profile" className="flex items-center gap-1">
          <User className="h-6 w-6 text-gray-700 cursor-pointer hover:text-blue-600" />
          <span className="text-sm text-gray-700">Hi, {customerName}</span>
        </Link>
      )}

      {/* Cart */}
      <div className="relative shrink-0">
        <Link to = "/cart">
         <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-blue-600" />
        <span className="absolute -top-1 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
          {cartItems.length}
        </span>
        </Link>
       
      </div>
    </div>
  );
}

export default memo(NavbarIcons);

