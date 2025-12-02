// src/pages/Serums.jsx
import CollectionPage from "./CollectionPage";
import { GET_SERUMS_PRODUCTS } from "../qraphql/queries";
import serumsImage from "../assets/serum.webp";

export default function Serums() {
  return (
    <CollectionPage
      query={GET_SERUMS_PRODUCTS}
      bannerImage={serumsImage}
      fallbackTitle="Serums"
    />
  );
}
