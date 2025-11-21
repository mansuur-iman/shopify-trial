// src/pages/Lipsticks.jsx
import { GET_LIPSTICKS_PRODUCTS } from "../qraphql/queries";
import CollectionPage from "./CollectionPage.jsx";

import lipstickImage from "../assets/lipstick.jpg";

export default function Lipsticks() {
  return (
    <CollectionPage
      query={GET_LIPSTICKS_PRODUCTS}
      bannerImage={lipstickImage}
      fallbackTitle="Lipsticks"
    />
  );
}
