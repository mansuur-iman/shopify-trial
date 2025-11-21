// src/pages/Masks.jsx

import { GET_MASKS_PRODUCTS } from "../qraphql/queries"; // Assuming you define this query here
import CollectionPage from "./CollectionPage";
import masksImage from "../assets/favorite.jpg";

export default function Masks() {
  return (
    <CollectionPage
      query={GET_MASKS_PRODUCTS}
      bannerImage={masksImage}
      fallbackTitle="Masks"
    />
  );
}
