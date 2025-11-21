// src/components/product/ProductAccordion.jsx
import React from "react";
import { Plus, X } from "lucide-react";

const AccordionItem = ({
  title,
  content,
  sectionKey,
  openSection,
  toggleSection,
  isHtml = false,
}) => (
  <div className="border-b border-gray-200 py-4">
    <button
      onClick={() => toggleSection(sectionKey)}
      className="flex justify-between items-center w-full text-left font-medium text-gray-900"
    >
      <span>{title}</span>
      {openSection === sectionKey ? <X size={18} /> : <Plus size={18} />}
    </button>
    {openSection === sectionKey &&
      (isHtml ? (
        <div
          className="mt-3 text-sm text-gray-700"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : (
        <p className="mt-3 text-sm text-gray-700">{content}</p>
      ))}
  </div>
);

export default function ProductAccordion({
  detailedDescription,
  howToUse,
  ingredients,
  benefits,
  openSection,
  toggleSection,
}) {
  return (
    <div className="border-t border-gray-200 mt-6">
      <AccordionItem
        title="Description"
        content={detailedDescription}
        sectionKey="description"
        openSection={openSection}
        toggleSection={toggleSection}
        isHtml={true}
      />

      {howToUse && (
        <AccordionItem
          title="How to Use"
          content={howToUse}
          sectionKey="howtouse"
          openSection={openSection}
          toggleSection={toggleSection}
        />
      )}

      {ingredients && (
        <AccordionItem
          title="Ingredients"
          content={ingredients}
          sectionKey="ingredients"
          openSection={openSection}
          toggleSection={toggleSection}
        />
      )}

      {benefits && (
        <AccordionItem
          title="Benefits"
          content={benefits}
          sectionKey="benefits"
          openSection={openSection}
          toggleSection={toggleSection}
        />
      )}
    </div>
  );
}
