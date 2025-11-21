// src/components/product/ProductFaqs.jsx
import React from "react";
import Faq from "../Faq.jsx"; // Assuming Faq.jsx is in src/components/

export default function ProductFaqs({ faqs }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 border-t border-gray-200 mt-16">
      <h2 className="text-4xl font-serif text-center text-gray-900 mb-10">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <Faq key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
}
