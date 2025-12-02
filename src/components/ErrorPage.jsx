import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function ErrorPage() {
  return (
    <div className="w-full min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center gap-4 p-4 text-center">

      <AlertTriangle size={80} className="text-blue-600" />

      <p className="text-2xl font-semibold">
        Page Not Found
      </p>

      <span className="text-gray-600">
        The page you're trying to reach doesn't exist.
      </span>

      <Link to="/">
        <button
          type="button"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          <ArrowLeft size={20} />
          Go Back Home
        </button>
      </Link>

    </div>
  );
}
