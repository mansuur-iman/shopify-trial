// src/pages/Highlighters.jsx
import { GET_HIGHLIGHTERS_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import highlightersImage from "../assets/highlighters.webp";

export default function Highlighters() {
  return (
    <CollectionPage
      query={GET_HIGHLIGHTERS_PRODUCTS}
      bannerImage={highlightersImage}
      fallbackTitle="Highlighters"
    />
  );
}
