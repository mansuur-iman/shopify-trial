import { Link } from "react-router";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-14 mt-20 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Column 1 – Shop */}
        <div>
          <h3 className="font-semibold mb-4">Shop</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <Link to="/bestsellers">Bestsellers</Link>
            <Link to="/subscribe">Subscribe & Save</Link>
            <Link to="/rewards">Rewards</Link>
            <Link to="/gift-cards">Gift Cards</Link>
          </ul>
        </div>

        {/* Column 2 – Help */}
        <div>
          <h3 className="font-semibold mb-4">Help</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <Link to="/account">My Account</Link>
            <Link to="/track">Track Order</Link>
            <Link to="/returns">Start a Return</Link>
            <Link to="/contact">Contact Us</Link>
          </ul>
        </div>

        {/* Column 3 – About */}
        <div>
          <h3 className="font-semibold mb-4">About</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <Link to="/mission">Our Mission</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/clean">Clean Beauty</Link>
            <Link to="/affiliates">Affiliates</Link>
          </ul>
        </div>

        {/* Column 4 – Newsletter */}
        <div>
          <h3 className="font-semibold mb-4">10% Off Your First Order</h3>
          <p className="text-sm mb-4">
            Sign up to get news, product launches and exclusive offers.
          </p>

          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            <button className="bg-black text-white rounded-md px-4 text-sm">
              Send
            </button>
          </form>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#"><Instagram /></a>
            <a href="#"><Facebook /></a>
            <a href="#"><Twitter /></a>
            <a href="#"><Mail /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-t-white mt-12 pt-6 px-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} GlowSkin. All rights reserved · 
        <Link to="/privacy" className="mx-2">Privacy</Link> ·
        <Link to="/terms" className="mx-2">Terms</Link> ·
        <Link to="/accessibility" className="mx-2">Accessibility</Link>
      </div>
    </footer>
  );
}
