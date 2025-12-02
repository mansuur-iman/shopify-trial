// src/pages/Toners.jsx
import CollectionPage from "./CollectionPage";
import { GET_TONERS_PRODUCTS } from "../qraphql/queries";
import tonersImage from "../assets/toners.webp";

export default function Toners() {
  return (
    <CollectionPage
      query={GET_TONERS_PRODUCTS}
      bannerImage={tonersImage}
      fallbackTitle="Toners"
    />
  );
}
