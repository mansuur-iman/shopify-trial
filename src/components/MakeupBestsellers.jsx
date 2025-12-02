// src/pages/MakeupBestsellers.jsx
import { GET_MAKEUP_BESTSELLERS_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import makeupBestsellerImage from "../assets/m.best.webp";

export default function MakeupBestsellers() {
  return (
    <CollectionPage
      query={GET_MAKEUP_BESTSELLERS_PRODUCTS}
      bannerImage={makeupBestsellerImage}
      fallbackTitle="Makeup Bestsellers"
    />
  );
}
