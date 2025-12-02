
import { SearchX } from "lucide-react";


export default function SearchError() {
  return (
    <div className="w-full min-h-screen flex flex-col gap-2 justify-center items-center p-6 text-center">
     <SearchX size={80}/>
      <p className="text-2xl font-semibold text-black mt-4">
        Product not found
      </p>
      <span className="text-gray-600">Please try another search</span>
    </div>
  );
}
