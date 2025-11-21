import { useState } from "react";
import { Plus, X } from "lucide-react";

export default function FaqPage({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full text-left font-medium text-gray-900"
      >
        <span>{question}</span>
        {open ? <X size={18} /> : <Plus size={18} />}
      </button>

      {open && (
        <div className="mt-3 text-gray-700 leading-relaxed text-sm">
          {answer}
        </div>
      )}
    </div>
  );
}
