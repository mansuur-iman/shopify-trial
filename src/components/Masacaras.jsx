// src/pages/Mascaras.jsx
import { GET_MASCARAS_PRODUCTS } from "../qraphql/queries";

import mascaraImage from "../assets/mascara.webp";
import CollectionPage from "./CollectionPage.jsx";

export default function Mascaras() {
  return (
    <CollectionPage
      query={GET_MASCARAS_PRODUCTS}
      bannerImage={mascaraImage}
      fallbackTitle="Mascaras"
    />
  );
}
