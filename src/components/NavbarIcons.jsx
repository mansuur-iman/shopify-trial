import { memo } from "react";
import { Search, User, ShoppingCart } from "lucide-react";

function NavbarIcons() {
  return (
    <div className="flex items-center space-x-4">
      <Search className="h-6 w-6 text-gray-700 cursor-pointer hover:text-indigo-600" />
      <User className="h-6 w-6 text-gray-700 cursor-pointer hover:text-indigo-600" />

      <div className="relative cursor-pointer">
        <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-indigo-600" />
        <span className="absolute -top-1 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
          2
        </span>
      </div>
    </div>
  );
}

export default memo(NavbarIcons);
