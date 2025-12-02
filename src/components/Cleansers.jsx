// src/pages/Masks.jsx
import { GET_CLEANSERS_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";
import cleanserImage from "../assets/cleanser.webp";

export default function Cleansers() {
  return (
    <CollectionPage
      query={GET_CLEANSERS_PRODUCTS}
      bannerImage={cleanserImage}
      fallbackTitle="Cleansers"
    />
  );
}
