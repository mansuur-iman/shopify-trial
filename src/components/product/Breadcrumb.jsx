// src/components/product/Breadcrumb.jsx
import React from "react";
import { Link } from "react-router"; // or react-router-dom
import { ChevronRight } from "lucide-react";

function Breadcrumb({ productTitle }) {
  return (
    <div className="py-6 px-4 flex items-center gap-2 text-sm border-b border-gray-100">
      <Link to="/" className="font-semibold hover:underline underline-offset-4">
        Home
      </Link>

      <ChevronRight className="w-4 h-4 text-gray-500" />
      <span className="text-gray-700">{productTitle}</span>
    </div>
  );
}

// Only re-render if productTitle changes
export default React.memo(Breadcrumb);
